import { Controller, Get, Post, Body, Patch, Param, Query, BadRequestException } from '@nestjs/common';
import { GuestsService } from './guests.service';
import { CreateGuestDto, UpdateGuestDto } from './dto/create-guest.dto';

@Controller('guests')
export class GuestsController {
    constructor(private readonly guestsService: GuestsService) { }

    @Post()
    create(@Body() createGuestDto: CreateGuestDto) {
        return this.guestsService.create(createGuestDto);
    }

    @Get()
    findAll(
        @Query('organizationId') organizationId: string,
        @Query('search') search?: string,
    ) {
        // In a real app, current user's orgId would be injected automatically
        // For now we require it as query param or default logic
        if (!organizationId) {
            // Fallback or throw? Let's check if we can get it from context later.
            // For now, allow empty find for testing if no orgId provided? No, returns empty.
        }
        return this.guestsService.findAll(organizationId, search);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.guestsService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateGuestDto: UpdateGuestDto) {
        return this.guestsService.update(id, updateGuestDto);
    }
}
