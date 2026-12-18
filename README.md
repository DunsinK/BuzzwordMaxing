# BuzzwordMaxing

Django application and infrastructure experiments for load testing.

## Goal

Measure how a small Django/Twitter-style application behaves as virtual-user
traffic increases.

## Initial application

- Django
- PostgreSQL
- Gunicorn
- k6
- Optional Redis
- Optional Nginx
- Optional Kubernetes

## Local development

docker compose up --build
docker compose exec django python manage.py migrate
docker compose exec django python manage.py createsuperuser
k6 run stress/load-test.js

## Data model

- User
- Post
- Follow
- Unique follow relationship
- Indexed post creation time

## Deployment experiments

### Baseline
SQLite or PostgreSQL on one Django process.

### PostgreSQL
Run Django and PostgreSQL in separate containers.

### Load balanced
Run three identical Django replicas behind Nginx.

### Redis
Use Redis for caching and shared sessions.

### Kubernetes
Run Django as a deployment with CPU-based horizontal pod autoscaling.

### Future
- PostgreSQL read replicas
- PgBouncer
- CDN
- Celery/Redis task queue
- Object storage
- Fan-out timelines

## Stress testing

Use k6 with realistic virtual-user journeys.

1. Ramp to 500 users.
2. Ramp to 5,000 users.
3. Sustain the target load.
4. Ramp to zero.
5. Record latency, throughput, CPU, memory, database connections, and errors.

Do not compare deployments until PostgreSQL, request size, cache warming,
and test scripts are held constant.

## Evaluation

Each deployment should produce:
- Requests per second
- p50/p95/p99 latency
- Error rate
- Django CPU/memory
- PostgreSQL CPU/memory/connections
- Redis hit/miss ratio
- Container restarts
- Autoscaler behavior