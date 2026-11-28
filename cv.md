---
title: CV
permalink: /cv/
wide: true
---
{% if site.cv_pdf != "" %}
<p class="actions"><a class="button primary" href="{{ site.cv_pdf | relative_url }}" download>Download CV (PDF)</a></p>
<object class="cv-preview" data="{{ site.cv_pdf | relative_url }}" type="application/pdf" aria-label="Kaies Al Mahmud’s CV"><a href="{{ site.cv_pdf | relative_url }}">Open CV (PDF)</a></object>
{% endif %}
