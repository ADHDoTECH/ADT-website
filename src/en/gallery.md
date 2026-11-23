---
title: Gallery
description: "Want to see us in action? Photos from ADHDoTECH's meetings, lectures and events."
---
{% from "components.njk" import gallery as photos %}
# Gallery

Want to see us in action? Take a look at our social impact work.

{{ photos(gallery.activities, "From ADHDoTECH's activities") }}

## Highlights

{{ photos(gallery.highlights, "From ADHDoTECH's activities") }}
