-- DECOM | Sistema de Programación — esquema base (Fase 3)
create table areas (id uuid primary key default gen_random_uuid(), nombre text unique not null, activa boolean default true);
insert into areas(nombre) values ('Proyección');
create table auxiliares (
  id uuid primary key default gen_random_uuid(),
  area_id uuid not null references areas(id),
  nombres text not null, apellidos text not null, contacto text,
  activo boolean not null default true,
  disponibilidad_general text not null default 'completa' check (disponibilidad_general in ('completa','limitada','no_disponible')),
  observaciones text, es_prueba boolean not null default false,
  creado_en timestamptz default now());
create table ausencias (
  id uuid primary key default gen_random_uuid(),
  auxiliar_id uuid not null references auxiliares(id) on delete cascade,
  desde date not null, hasta date not null, motivo text, check (hasta >= desde));
create table eventos (
  id uuid primary key default gen_random_uuid(),
  area_id uuid not null references areas(id),
  nombre text not null, descripcion text,
  fecha_inicio date not null, fecha_fin date not null, check (fecha_fin >= fecha_inicio));
create table programaciones (
  id uuid primary key default gen_random_uuid(),
  area_id uuid not null references areas(id),
  tipo text not null check (tipo in ('mensual','semanal','evento')),
  desde date not null, hasta date not null,
  estado text not null default 'borrador' check (estado in ('borrador','aprobada','publicada')),
  creado_en timestamptz default now());
create table servicios (
  id uuid primary key default gen_random_uuid(),
  programacion_id uuid not null references programaciones(id) on delete cascade,
  evento_id uuid references eventos(id),
  fecha date not null, hora time not null,
  tipo text not null check (tipo in ('ordinario','especial')),
  cupos int not null default 1 check (cupos between 1 and 5),
  unique (fecha, hora, programacion_id));
create table asignaciones (
  id uuid primary key default gen_random_uuid(),
  servicio_id uuid not null references servicios(id) on delete cascade,
  auxiliar_id uuid not null references auxiliares(id),
  excepcion_manual boolean not null default false,
  unique (servicio_id, auxiliar_id));
create table registro_cambios (
  id uuid primary key default gen_random_uuid(),
  programacion_id uuid references programaciones(id) on delete cascade,
  detalle text not null, creado_en timestamptz default now());
-- Seguridad: solo usuarios autenticados (tú). Desactiva el registro público en Authentication > Providers > Email.
do $$ declare t text; begin
  foreach t in array array['areas','auxiliares','ausencias','eventos','programaciones','servicios','asignaciones','registro_cambios'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "admin_total" on %I for all to authenticated using (true) with check (true)', t);
  end loop; end $$;
