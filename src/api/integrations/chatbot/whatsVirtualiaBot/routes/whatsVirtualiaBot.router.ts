import { RouterBroker } from '@api/abstract/abstract.router';
import { IgnoreJidDto } from '@api/dto/chatbot.dto';
import { InstanceDto } from '@api/dto/instance.dto';
import { HttpStatus } from '@api/routes/index.router';
import { whatsVirtualiaBotController } from '@api/server.module';
import { instanceSchema } from '@validate/instance.schema';
import { RequestHandler, Router } from 'express';

import { WhatsVirtualiaBotDto, WhatsVirtualiaBotSettingDto } from '../dto/whatsVirtualiaBot.dto';
import {
  whatsVirtualiaBotIgnoreJidSchema,
  whatsVirtualiaBotSchema,
  whatsVirtualiaBotSettingSchema,
  whatsVirtualiaBotStatusSchema,
} from '../validate/whatsVirtualiaBot.schema';

export class WhatsVirtualiaBotRouter extends RouterBroker {
  constructor(...guards: RequestHandler[]) {
    super();
    this.router
      .post(this.routerPath('create'), ...guards, async (req, res) => {
        const response = await this.dataValidate<WhatsVirtualiaBotDto>({
          request: req,
          schema: whatsVirtualiaBotSchema,
          ClassRef: WhatsVirtualiaBotDto,
          execute: (instance, data) => whatsVirtualiaBotController.createBot(instance, data),
        });

        res.status(HttpStatus.CREATED).json(response);
      })
      .get(this.routerPath('find'), ...guards, async (req, res) => {
        const response = await this.dataValidate<InstanceDto>({
          request: req,
          schema: instanceSchema,
          ClassRef: InstanceDto,
          execute: (instance) => whatsVirtualiaBotController.findBot(instance),
        });

        res.status(HttpStatus.OK).json(response);
      })
      .get(this.routerPath('fetch/:whatsVirtualiaBotId'), ...guards, async (req, res) => {
        const response = await this.dataValidate<InstanceDto>({
          request: req,
          schema: instanceSchema,
          ClassRef: InstanceDto,
          execute: (instance) => whatsVirtualiaBotController.fetchBot(instance, req.params.whatsVirtualiaBotId),
        });

        res.status(HttpStatus.OK).json(response);
      })
      .put(this.routerPath('update/:whatsVirtualiaBotId'), ...guards, async (req, res) => {
        const response = await this.dataValidate<WhatsVirtualiaBotDto>({
          request: req,
          schema: whatsVirtualiaBotSchema,
          ClassRef: WhatsVirtualiaBotDto,
          execute: (instance, data) => whatsVirtualiaBotController.updateBot(instance, req.params.whatsVirtualiaBotId, data),
        });

        res.status(HttpStatus.OK).json(response);
      })
      .delete(this.routerPath('delete/:whatsVirtualiaBotId'), ...guards, async (req, res) => {
        const response = await this.dataValidate<InstanceDto>({
          request: req,
          schema: instanceSchema,
          ClassRef: InstanceDto,
          execute: (instance) => whatsVirtualiaBotController.deleteBot(instance, req.params.whatsVirtualiaBotId),
        });

        res.status(HttpStatus.OK).json(response);
      })
      .post(this.routerPath('settings'), ...guards, async (req, res) => {
        const response = await this.dataValidate<WhatsVirtualiaBotSettingDto>({
          request: req,
          schema: whatsVirtualiaBotSettingSchema,
          ClassRef: WhatsVirtualiaBotSettingDto,
          execute: (instance, data) => whatsVirtualiaBotController.settings(instance, data),
        });

        res.status(HttpStatus.OK).json(response);
      })
      .get(this.routerPath('fetchSettings'), ...guards, async (req, res) => {
        const response = await this.dataValidate<InstanceDto>({
          request: req,
          schema: instanceSchema,
          ClassRef: InstanceDto,
          execute: (instance) => whatsVirtualiaBotController.fetchSettings(instance),
        });

        res.status(HttpStatus.OK).json(response);
      })
      .post(this.routerPath('changeStatus'), ...guards, async (req, res) => {
        const response = await this.dataValidate<InstanceDto>({
          request: req,
          schema: whatsVirtualiaBotStatusSchema,
          ClassRef: InstanceDto,
          execute: (instance, data) => whatsVirtualiaBotController.changeStatus(instance, data),
        });

        res.status(HttpStatus.OK).json(response);
      })
      .get(this.routerPath('fetchSessions/:whatsVirtualiaBotId'), ...guards, async (req, res) => {
        const response = await this.dataValidate<InstanceDto>({
          request: req,
          schema: instanceSchema,
          ClassRef: InstanceDto,
          execute: (instance) => whatsVirtualiaBotController.fetchSessions(instance, req.params.whatsVirtualiaBotId),
        });

        res.status(HttpStatus.OK).json(response);
      })
      .post(this.routerPath('ignoreJid'), ...guards, async (req, res) => {
        const response = await this.dataValidate<IgnoreJidDto>({
          request: req,
          schema: whatsVirtualiaBotIgnoreJidSchema,
          ClassRef: IgnoreJidDto,
          execute: (instance, data) => whatsVirtualiaBotController.ignoreJid(instance, data),
        });

        res.status(HttpStatus.OK).json(response);
      });
  }

  public readonly router: Router = Router();
}
