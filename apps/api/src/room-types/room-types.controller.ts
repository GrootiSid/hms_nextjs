import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { RoomTypesService } from './room-types.service';
import { CreateRoomTypeDto } from './dto/create-room-type.dto';
import { UpdateRoomTypeDto } from './dto/update-room-type.dto';

import { CurrentUser } from '../common/decorators/get-current-user.decorator';

@Controller('room-types')
export class RoomTypesController {
    constructor(private readonly roomTypesService: RoomTypesService) { }

    @Post()
    create(@Body() createRoomTypeDto: CreateRoomTypeDto) {
        // In a real app, verify user has access to this hotelId
        return this.roomTypesService.create(createRoomTypeDto);
    }

    @Get()
    findAll(@Query('hotelId') hotelId: string) {
        if (!hotelId) return []; // Or throw error
        return this.roomTypesService.findAll(hotelId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.roomTypesService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateRoomTypeDto: UpdateRoomTypeDto) {
        return this.roomTypesService.update(id, updateRoomTypeDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.roomTypesService.remove(id);
    }
}
