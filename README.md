
<a name="top"></a>
[![Kubernetes](https://imgs.search.brave.com/TOibGj_5MyyeBWMkS9Cej6mwj5LAQUQ-jM7STbSj9I0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNjEy/OTcxNS5wbmc)](#)

## Table of Contents
- [Helm Charts](#-about)
- [K8s Applications sources](#-certification)
- [Release Pipelines](#-how-to-build)
- [Documentation](#-documentation)

### Github Actions (Releases)

|Application|Release Pipeline| Status
|:-|:-|:-|
|Python App|[argocd-pythonapp](https://github.com/gtamilvanan17/kubernetes-projects/blob/master/.github/workflows/argocd-pythonapp.yaml)|![Python Release](https://github.com/gtamilvanan17/kubernetes-projects/actions/workflows/argocd-pythonapp.yaml/badge.svg)
|Nginx App|[argocd-pythonapp](https://github.com/gtamilvanan17/kubernetes-projects/blob/master/.github/workflows/argocd-nginx.yaml)|![Nginx Release](https://github.com/gtamilvanan17/kubernetes-projects/actions/workflows/argocd-nginx.yaml/badge.svg)
|React App|[argocd-pythonapp](https://github.com/gtamilvanan17/kubernetes-projects/blob/master/.github/workflows/argocd-reactapp.yaml)|![Reactapp Release](https://github.com/gtamilvanan17/kubernetes-projects/actions/workflows/argocd-reactapp.yaml/badge.svg)
|Swiggy App|[argocd-pythonapp](https://github.com/gtamilvanan17/kubernetes-projects/blob/master/.github/workflows/argocd-swiggy.yaml)|![Swiggy Release](https://github.com/gtamilvanan17/kubernetes-projects/actions/workflows/argocd-swiggy.yaml/badge.svg)
|Wanderlust App|[argocd-pythonapp](https://github.com/gtamilvanan17/kubernetes-projects/blob/master/.github/workflows/argocd-wanderlust.yaml)|![Wanderlust Release](https://github.com/gtamilvanan17/kubernetes-projects/actions/workflows/argocd-wanderlust.yaml/badge.svg)



## 📝 How to Build

To build the packages, follow these steps:

```shell
# Open a terminal (Command Prompt or PowerShell for Windows, Terminal for macOS or Linux)

# Ensure Git is installed
# Visit https://git-scm.com to download and install console Git if not already installed

# Clone the repository
git clone https://github.com/Abblix/Oidc.Server.git

# Navigate to the project directory
cd Oidc.Server

# Check if .NET SDK is installed
dotnet --version  # Check the installed version of .NET SDK
# Visit the official Microsoft website to install or update it if necessary

# Restore dependencies
dotnet restore

# Compile the project
dotnet build

```