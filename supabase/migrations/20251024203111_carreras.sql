drop table if exists producto cascade;
drop type if exists estados;

create type estados as enum ('disponible', 'agotado', 'descontinuado');

create table producto (
  id bigint primary key generated always as identity not null,
  created_at timestamp default now() not null,
  nombre text not null,
  descripcion text,
  precio numeric(10,2) not null,
  stock integer default 0 not null,
  estado estados default 'disponible' not null,
  categoria text not null,
  marca text not null
);
