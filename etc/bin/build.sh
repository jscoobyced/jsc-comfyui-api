#!/bin/bash

source ./etc/bin/source.sh

rm -Rf dist
$DOCKER_COMPOSE build build
$DOCKER_COMPOSE run --rm node pnpm --dir /app/ build
