import { BaseChatbotDto, BaseChatbotSettingDto } from '../../base-chatbot.dto';

export class WhatsVirtualiaBotDto extends BaseChatbotDto {
  apiUrl: string;
  apiKey: string;
}

export class WhatsVirtualiaBotSettingDto extends BaseChatbotSettingDto {
  botIdFallback?: string;
}
