# Agent Fit

## Superuser seed

```console
pnpm prisma db seed
```

Run the Prisma seed to create the initial Better Auth user. By default, it uses `superuser@example.com` and the password `superuser`. You can set `SUPERUSER_EMAIL` and `SUPERUSER_PASSWORD` to use different values. The seed does not create another account if the email already exists.
