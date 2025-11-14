import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module'; 
import { TweeetModule } from './tweeet/tweeet.module';
import { UsersService } from './users/users.service';
import { User } from './users/user.entity';
import { ProfileModule } from './profile/profile.module';
import { Profile } from './profile/profile.entity';

@Module({
  imports: [UsersModule, TweeetModule, TypeOrmModule.forRootAsync({

    useFactory: () => ({ 
    import: [],
    injectable: [],
    type: 'postgres',
    entities:[ User,Profile],
    //autoLoadEntities: true,
    synchronize: true,
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'admin3924',
    database: 'nestjs',
    }),
  }), ProfileModule],
  controllers: [AppController, ],
  providers: [AppService],
})
export class AppModule {}
