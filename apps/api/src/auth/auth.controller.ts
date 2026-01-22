import { Body, Controller, HttpCode, HttpStatus, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { AuthDto, CreateUserDto } from './dto/auth.dto';
import { Tokens } from './types';
import { Public, CurrentUser } from '../common/decorators';
import { RtStrategy } from './strategies/rt.strategy';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Public()
    @Post('local/signup')
    @HttpCode(HttpStatus.CREATED)
    signupLocal(@Body() dto: CreateUserDto): Promise<Tokens> {
        return this.authService.registerLocal(dto);
    }

    @Public()
    @Post('local/signin')
    @HttpCode(HttpStatus.OK)
    signinLocal(@Body() dto: AuthDto): Promise<Tokens> {
        return this.authService.loginLocal(dto);
    }

    @Post('logout')
    @HttpCode(HttpStatus.OK)
    logout(@CurrentUser('sub') userId: string) {
        return this.authService.logout(userId);
    }

    @Public()
    @UseGuards(AuthGuard('jwt-refresh'))
    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    refreshTokens(
        @CurrentUser('sub') userId: string,
        @CurrentUser('refreshToken') refreshToken: string
    ) {
        return this.authService.refreshTokens(userId, refreshToken);
    }
}
