# Spring

This is the Spring backend for Minicom.

The minimum JDK version required to run the server is version 21

## Setup

The start command runs any setup scripts you need.

## Starting the server

From the project root run `script/spring/start`

## Database

This project uses an in-memory database called H2.

For more information, check the official [H2 documentation](https://www.h2database.com/html/main.html).

Access the database by navigating to http://localhost:3001/h2-console/login.jsp. The current schema and creation commands are located in `schema.sql`.

### Database credentials

If the setup script doesn't prepopulate the correct URL, be sure to use the one below.

_url_: `jdbc:h2:file:~/minicom`

_username_: `sa`

(no password)

### Modifying the database

If you want to make changes to the database you can do it in two ways.

1. Manually run your `ALTER TABLE` commands directly in the console
2. By editing the schema file. You can change the DB by modifying the schema directly but this will involve **losing** any existing data you have. To change the database do the following steps:

   1. Edit the [schema file](https://github.com/intercom/minicom/blob/main/spring/src/main/resources/schema.sql)
   2. Remove the tables from the database by running `DROP TABLE` on the to-be-updated tables in the SQL console
   3. Stop the server
   4. Restart the server, `script/spring/start`
