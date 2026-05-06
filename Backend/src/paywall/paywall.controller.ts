import { Controller, Post, Body } from '@nestjs/common';
import { PaywallService } from './paywall.service';
import { SubscribeDto } from './dto/subscribe.dto';

@Controller('paywall')
export class PaywallController {
  constructor(private readonly paywallService: PaywallService) {}

  @Post('subscribe')
  subscribe(@Body() subscribeDto: SubscribeDto) {
    // Expected to be a webhook from Stripe / Apple / RevenueCat
    return this.paywallService.handleSubscriptionWebhook(subscribeDto);
  }
}

