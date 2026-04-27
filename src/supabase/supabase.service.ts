import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  public client: SupabaseClient;

  constructor(private configService: ConfigService) {
    const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
    const supabaseKey = this.configService.get<string>('SUPABASE_KEY');

    console.log('--- SUPABASE DEBUG ---');
    console.log('URL:', supabaseUrl || 'UNDEFINED! Check .env file');
    console.log('KEY:', supabaseKey ? 'Loaded successfully' : 'UNDEFINED! Check .env file');
    console.log('----------------------');

    if (!supabaseUrl || !supabaseKey) {
      throw new InternalServerErrorException('Missing Supabase environment variables');
    }

    this.client = createClient(supabaseUrl, supabaseKey);
  }
}