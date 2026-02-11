# Django

Welcome to the Django backend! For all operations run them from the project root folder.

## Setup

From the project root run `script/django/setup`

## Starting the server

From the project root run `script/django/start`

## Database

(Run all the below from the Django folder. `minicom/django`. Make sure the virtual env is activated: `source django/venv/bin/activate`)

- **Database console** `./manage.py dbshell`

Within the shell:

- **List tables** `.tables`
- **Show table contents** `.dump <table_name>`

#### Adding a column

Migrations in Django rely on inferring differences between your model definitions and table schemas. They’re not great and don’t work particularly well with SQLite (the default database for this project).
We recommend you nuke and recreate your DB for schema changes:

```
source bin/activate
rm -f ./db.sqlite3
./manage.py makemigrations
./manage.py migrate
```

- COLUMN TYPES
  ```
  CharField
  IntegerField
  EmailField
  ```
- COMMON OPTIONS

  ```
  max_length=
  default=
  null=True/False
  blank=True/False
  ```

  More information at the [Django documentation](https://docs.djangoproject.com/en/1.8/ref/models/fields/).
