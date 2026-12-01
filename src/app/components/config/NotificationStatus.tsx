import React, { useState } from 'react';
import { toast } from 'sonner';
import { Bell, Mail, MessageCircle, RefreshCw, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Config } from '../../types';
import * as api from '../../services/api';

interface NotificationStatusProps {
  config: Config;
  onTelegramSynced?: () => void;
}

/** Vista para usuarios con acceso: estado de los canales, sin credenciales. */
export function NotificationStatus({ config, onTelegramSynced }: NotificationStatusProps) {
  const [isSyncing, setIsSyncing] = useState(false);
  const status = config.channelStatus;
  const channels = [
    { name: 'Email', icon: <Mail className="h-5 w-5 text-blue-600" />, ready: !!status?.email, detail: config.notificationEmail },
    { name: 'WhatsApp', icon: <MessageCircle className="h-5 w-5 text-green-600" />, ready: !!status?.whatsapp, detail: config.notificationSettings.whatsappBusinessPhone },
    { name: 'Telegram', icon: <Send className="h-5 w-5 text-sky-500" />, ready: !!status?.telegram, detail: config.notificationSettings.telegramBotUsername ? `@${config.notificationSettings.telegramBotUsername}` : '' },
  ];

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const { linked } = await api.syncTelegramLinks();
      if (linked > 0) onTelegramSynced?.();
      toast.success(linked > 0 ? `${linked} vínculo(s) de Telegram actualizados` : 'No hay vínculos nuevos pendientes');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'No se pudo sincronizar Telegram');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 sm:p-6">
      <div className="mb-2 flex items-center">
        <Bell className="mr-2 h-5 w-5 text-blue-600" />
        <h2 className="text-xl text-gray-900">Canales de Notificación</h2>
      </div>
      <p className="mb-4 text-sm text-gray-600">
        El encargado del negocio configura el correo y las claves. Los avisos que envíes salen de esas cuentas.
      </p>
      <ul className="divide-y divide-gray-100">
        {channels.map(channel => (
          <li key={channel.name} className="flex flex-wrap items-center justify-between gap-2 py-3">
            <div className="flex items-center gap-2">
              {channel.icon}
              <span className="text-gray-900">{channel.name}</span>
              {channel.ready && channel.detail && <span className="text-sm text-gray-500">{channel.detail}</span>}
            </div>
            <span className={`rounded-full px-2 py-1 text-xs ${channel.ready ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {channel.ready ? 'Disponible' : 'Sin configurar'}
            </span>
          </li>
        ))}
      </ul>
      {status?.telegram && (
        <Button type="button" variant="outline" disabled={isSyncing} onClick={handleSync} className="mt-2">
          <RefreshCw className={`mr-2 h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
          Sincronizar vínculos de Telegram
        </Button>
      )}
    </div>
  );
}
