{{- define "nginx-app.name" -}}
nginx
{{- end }}

{{- define "nginx-app.fullname" -}}
{{ include "nginx-app.name" . }}-{{ .Release.Name }}
{{- end }}
