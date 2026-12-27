#!/bin/bash

# SUID chrome-sandbox for Electron 5+
chmod 4755 '/usr/lib/netcher/chrome-sandbox' || true

update-mime-database /usr/share/mime || true
update-desktop-database /usr/share/applications || true
