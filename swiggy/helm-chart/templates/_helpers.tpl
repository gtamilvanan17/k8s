{{/*
Expand the name of the chart.
Override with .Values.nameOverride if provided.
*/}}
{{- define "swiggyapp.name" -}}
{{- default .Chart.Name .Values.nameOverride | trunc 63 | trimSuffix "-" -}}
{{- end }}

{{/*
Create a fully qualified app name.
Uses release name unless overridden.
*/}}
{{- define "swiggyapp.fullname" -}}
{{- if .Values.fullnameOverride }}
{{- .Values.fullnameOverride | trunc 63 | trimSuffix "-" -}}
{{- else }}
{{- printf "%s-%s" (include "swiggyapp.name" .) .Release.Name | trunc 63 | trimSuffix "-" -}}
{{- end }}
{{- end }}

{{/*
Common labels
*/}}
{{- define "swiggyapp.labels" -}}
app.kubernetes.io/name: {{ include "swiggyapp.name" . }}
helm.sh/chart: {{ .Chart.Name }}-{{ .Chart.Version | replace "+" "_" }}
app.kubernetes.io/instance: {{ .Release.Name }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
{{- end }}

{{/*
Selector labels
*/}}
{{- define "swiggyapp.selectorLabels" -}}
app.kubernetes.io/name: {{ include "swiggyapp.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}
