cd /root/deskcommcrm && bash hostgator-setup-kit/backup.sh && \
( crontab -l 2>/dev/null | grep -v 'hostgator-setup-kit/backup.sh'; \
  echo '0 3 * * * cd /root/deskcommcrm && bash hostgator-setup-kit/backup.sh >> /root/backup-crm.log 2>&1' ) | crontab - && \
echo "Backup diario agendado:" && crontab -l | grep backup.sh
