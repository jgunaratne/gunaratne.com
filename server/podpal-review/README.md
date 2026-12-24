# PodPal App Review access

Lets Apple's reviewers use PodPal's AI features without being given a Gemini key. They enter a
review code in PodPal where a key would go. PodPal sends it to `https://gunaratne.com/podpal/review`
and gets the key back. It keeps the key in memory and never shows it.

On the server, as root:

- `podpal-review on` asks for the key, turns access on for 30 days and prints a new review code.
  Run it again to change the key or the code.
- `podpal-review off` turns access off and removes the key. Do this after approval, and delete the
  key in Google AI Studio.
- `journalctl -u podpal-review` shows each try, without the key or code.

The key is in `/etc/podpal-review/config.json`, readable by root only. The code is stored only as a
hash. Never commit either. The app does receive the key, so someone with a code and network tools
could read it. Use a key made only for the review, with a low spending limit.

## Install or update

```bash
install -d /opt/podpal-review
install -m 755 server.mjs admin.mjs /opt/podpal-review/
ln -sf /opt/podpal-review/admin.mjs /usr/local/bin/podpal-review
install -m 644 podpal-review.service /etc/systemd/system/
systemctl daemon-reload
```

`nginx.conf` goes inside the `gunaratne.com` server block, before `location /`.

## Recall Tutor

Recall Tutor has the same thing, with its own code, key and service. The code starts with `RECALL`
and the address is `https://gunaratne.com/recall-tutor/review`. Use `recalltutor-review on` and
`recalltutor-review off`. Turning one app off doesn't affect the other.

```bash
install -d /opt/recalltutor-review
install -m 755 server.mjs admin.mjs /opt/recalltutor-review/
printf '#!/bin/sh\nAPP=recalltutor exec /opt/recalltutor-review/admin.mjs "$@"\n' > /usr/local/bin/recalltutor-review
chmod 755 /usr/local/bin/recalltutor-review
install -m 644 recalltutor-review.service /etc/systemd/system/
systemctl daemon-reload
```

`nginx-recalltutor.conf` goes next to PodPal's.
