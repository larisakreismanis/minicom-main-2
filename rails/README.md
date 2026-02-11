# Rails

Welcome to the Rails backend! For all operations other than start and setup (which are run from the project root), cd into the rails folder to run commands.

## Setup

From the project root run `script/rails/setup`

## Starting the server

From the project root run `script/rails/start`

## Database

(Run all the below from the rails folder. `minicom/rails`)

- **Create a migration.** Change the structure of the database tables. `bin/rails generate migration AddPartNumberToProducts`
- **Apply migration to database.** `bin/rake db:migrate`
- **Reset database. Purge all data and reload tables.** `bin/rake db:reset`

#### Adding a column

Create a new migration:
`bin/rails generate migration AddReadStateToMessages`

Open the generated file, put an `add_column` call in the change method.

```
def change
    add_column :messages, :read, :boolean, :default => false
end
```

Apply the change to database with `bin/rake db:migrate`

More infomation at the [Rails Documentation](https://guides.rubyonrails.org/active_record_migrations.html)
