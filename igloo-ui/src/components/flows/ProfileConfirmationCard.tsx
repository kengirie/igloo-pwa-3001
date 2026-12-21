import * as React from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { useLocale } from '../../lib/i18n';

type Props = {
  title?: string;
  description?: string;
  profileName: string;
  sharePublicKey: string;
  groupPublicKey: string;
  relays: string[];
};

export function ProfileConfirmationCard({
  title,
  description,
  profileName,
  sharePublicKey,
  groupPublicKey,
  relays,
}: Props) {
  const { t } = useLocale();
  return (
    <Card className="igloo-confirm-shell">
      <CardHeader>
        <div className="igloo-confirm-kicker">{t('confirm.kicker')}</div>
        <CardTitle>{title ?? t('confirm.title')}</CardTitle>
        {description ?? t('confirm.desc') ? <CardDescription>{description ?? t('confirm.desc')}</CardDescription> : null}
      </CardHeader>
      <CardContent className="igloo-stack">
        <div className="igloo-confirm-primary">
          <span className="igloo-confirm-label">{t('confirm.profile')}</span>
          <strong>{profileName}</strong>
        </div>
        <div className="igloo-confirm-grid">
          <div className="igloo-confirm-item">
            <span>{t('confirm.shareKey')}</span>
            <code>{sharePublicKey}</code>
          </div>
          <div className="igloo-confirm-item">
            <span>{t('confirm.groupKey')}</span>
            <code>{groupPublicKey}</code>
          </div>
        </div>
        <div className="igloo-confirm-item">
          <span>{t('confirm.relays')}</span>
          {relays.length ? (
            <div className="igloo-confirm-relays">
              {relays.map((relay) => (
                <code key={relay}>{relay}</code>
              ))}
            </div>
          ) : (
            <code>{t('common.none')}</code>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
