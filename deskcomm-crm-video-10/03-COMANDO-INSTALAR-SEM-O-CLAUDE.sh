cat > /root/instalar-crm.sh <<'EOF'
#!/usr/bin/env bash
set -e
DOMINIO="crm.suaempresa.com.br"
EMAIL="voce@suaempresa.com.br"
case "$DOMINIO $EMAIL" in *suaempresa*) echo "PARE: preencha seu endereco e e-mail no topo do guia e copie de novo."; exit 1;; esac

echo "== 1/4 Conferindo o DNS de $DOMINIO =="
IP_DNS=$(getent ahostsv4 "$DOMINIO" | awk 'NR==1{print $1}')
echo "IPs desta VPS: $(hostname -I) | $DOMINIO aponta para: ${IP_DNS:-nada}"
if [ -z "$IP_DNS" ] || ! hostname -I | tr ' ' '\n' | grep -qx "$IP_DNS"; then
  echo "PARE: o dominio ainda nao aponta para esta VPS (passo 2). Na Cloudflare, nuvem cinza."
  echo "Espere uns minutos e rode de novo: bash /root/instalar-crm.sh"
  exit 1
fi

echo "== 2/4 Baixando o DeskcommCRM =="
apt-get update -qq && apt-get install -y -qq git >/dev/null
cd /root
[ -d deskcommcrm ] || git clone https://github.com/melgarafael/DeskcommCRM.git deskcommcrm
cd deskcommcrm

echo "== 3/4 Criando o seu login de administrador =="
mkdir -p .runtime && chmod 700 .runtime
if [ ! -f .runtime/admin-credentials ]; then
  ( umask 077; printf 'OWNER_EMAIL=%s\nOWNER_PASSWORD=%s\n' "$EMAIL" "$(openssl rand -hex 12)" > .runtime/admin-credentials )
fi

echo "== 4/4 Instalando Docker, Supabase e o CRM (demora: sao uns 9 GB para baixar) =="
bash ubuntu-production-installer.sh --domain "$DOMINIO"

echo
echo "================ SEU ACESSO ================"
echo "Endereco: https://$DOMINIO"
grep -E '^OWNER_(EMAIL|PASSWORD)=' /root/deskcommcrm/.runtime/admin-credentials
echo "============================================"
EOF
bash /root/instalar-crm.sh
