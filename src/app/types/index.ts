export interface Employee {
  id: number;
  name: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  image?: string;
  schedule: string;
  workingDays: number[];
  status: 'available' | 'busy' | 'partially';
  color: string;
}

export interface Client {
  id: number;
  name: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  employeeId: number;
  notes?: string;
  telegramChatId?: string | null;
}

export interface Appointment {
  id: number;
  employeeId: number;
  employeeName: string;
  clientName: string;
  clientId: number;
  day: number;
  startHour: number;
  endHour: number;
  notes: string;
  zoomLink: string;
  color: string;
}

export interface EmailTemplate {
  id: number;
  name: string;
  subject: string;
  body: string;
  triggerType: 'two_days_before' | 'today' | 'custom';
  isActive: boolean;
}

export interface BusinessInfo {
  name: string;
  address: string;
  businessHours: string;
  rnc: string;
  /** Identificador del tipo de negocio (ver shared/businessTypes.js) */
  type: string;
  /** Texto libre cuando type === 'other' */
  typeLabel: string;
}

export interface CalendarSync {
  googleConnected: boolean;
  googleEmail?: string;
  outlookConnected: boolean;
  outlookEmail?: string;
}

export interface NotificationSettings {
  emailEnabled: boolean;
  emailFromName: string;
  smtpHost: string;
  smtpPort: string;
  smtpUser: string;
  smtpPassword: string;
  whatsappEnabled: boolean;
  whatsappBusinessPhone: string;
  whatsappPhoneNumberId: string;
  whatsappBusinessAccountId: string;
  whatsappAccessToken: string;
  whatsappWebhookVerifyToken: string;
  whatsappTemplateName: string;
  whatsappTemplateLang: string;
  phoneCountryCode: string;
  telegramEnabled: boolean;
  telegramBotToken: string;
  telegramBotUsername: string;
}

export interface NotificationResult {
  channel: 'email' | 'whatsapp' | 'telegram' | 'general';
  status: 'sent' | 'skipped' | 'failed';
  message: string;
}

export interface Config {
  notificationEmail: string;
  notificationSettings: NotificationSettings;
  emailTemplates: EmailTemplate[];
  businessInfo: BusinessInfo;
  calendarSync: CalendarSync;
  /** Calculado por el servidor: canales activos y con datos completos */
  channelStatus?: { email: boolean; whatsapp: boolean; telegram: boolean };
}
