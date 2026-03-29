import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import {
  CreateUserDto,
  JwtPayload,
  SignInResponse,
  UpdateUserDto,
} from '@app/commons';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(createUserDto.password, salt);
    const createdUser = new this.userModel({
      ...createUserDto,
      password: hashedPass,
    });
    return (await createdUser.save()).toObject();
  }

  async login(email: string, pass: string): Promise<SignInResponse> {
    const user = await this.userModel.findOne({ email });
    if (user && (await bcrypt.compare(pass, user.password))) {
      const payload: JwtPayload = {
        sub: user._id.toString(),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      };
      return {
        access_token: await this.jwtService.signAsync(payload),
      };
    }
    throw new RpcException({ status: 401, message: 'Unauthorized' });
  }

  async validateToken(token: string) {
    return await this.jwtService.verifyAsync<JwtPayload>(token);
  }

  async findAll() {
    return await this.userModel.find().lean().exec();
  }

  async findByEmail(email: string) {
    return await this.userModel.findOne({ email }).lean().exec();
  }

  async update(id: string, data: UpdateUserDto) {
    return await this.userModel
      .findByIdAndUpdate(id, data, {
        returnDocument: 'after',
      })
      .lean()
      .exec();
  }

  async delete(id: string) {
    return await this.userModel.findByIdAndDelete(id).lean().exec();
  }
}
