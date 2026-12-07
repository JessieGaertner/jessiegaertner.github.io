---
layout: single
title: "Credentials"
permalink: /credentials/
author: Jessie Gaertner
author_profile: true
---

## Certifications

Click a badge's button to verify it on Credly.

<div class="cert-grid">
{% for cert in site.data.credentials.certifications %}
<div class="cert-card">
  <img class="cert-card__badge" src="{{ cert.image }}" alt="{{ cert.name }} badge" loading="lazy" width="56" height="56">
  <div class="cert-card__body">
    <p class="cert-card__name">{{ cert.name }}</p>
    <p class="cert-card__meta">{{ cert.issuer }}{% if cert.earned %} · Earned {{ cert.earned }}{% endif %}{% if cert.expires %} · Valid through {{ cert.expires }}{% endif %}</p>
    {% if cert.url %}<a class="cert-card__btn" href="{{ cert.url }}" target="_blank" rel="noopener">Verify on Credly ↗</a>{% endif %}
  </div>
</div>
{% endfor %}
</div>

<p class="cert-more">
  See my full list of certifications on
  <a href="https://www.linkedin.com/in/jessie-gaertner-292a3210a/details/certifications/" target="_blank" rel="noopener">LinkedIn ↗</a>
</p>
