# Troubleshooting

If you find your Minicom setup is not working correctly below you may find some resolutions to some common problems others have had:

## Admin and Customer 404 pages on Windows

`start.bat` Windows users, if you find that the customer or admin scripts are running correctly but their pages are showing 404s you are possibly running the scripts from the wrong directory. **Please make sure to run the `script\admin\start` and `script\customer\start` scripts from the project root.**

## `python3 command not recognized` on Windows

In some versions of Windows Python 3 doesn't get installed with a `python3` executable. To resolve quickly you can just follow the advice in [this Stackoverflow question](https://stackoverflow.com/a/60597491/323999).

## My CSS or JavaScript changes for the admin/customer pages aren't appearing

Some static servers may aggressively cache your assets. To workaround this you can disable your cache in the Developer Tools to make sure to always grab the latest changes.

## On MacOS `script/django/setup` is failing with errors such as ModuleNotFoundError: No module named 'distutils'

Try installing python 3.11 using [asdf](https://asdf-vm.com/guide/getting-started.html) and running using that version.
