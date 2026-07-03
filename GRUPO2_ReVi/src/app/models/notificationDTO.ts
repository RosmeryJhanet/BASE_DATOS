export class NotificationDTO {
  idNotification: number = 0;
  message: string = '';
  type: string = '';
  notificationDate: string = '';
  read: boolean = false;
  idReference: number | null = null;
}
