import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class TeachersService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll(page: number, limit: number, search?: string, department?: string) {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    let query = this.supabase.client
      .from('teachers_with_stats')
      .select('*', { count: 'exact' });

    if (search) {
      query = query.ilike('name', `%${search}%`);
    }
    if (department) {
      query = query.eq('department', department);
    }

    const { data, count, error } = await query.range(from, to);

    if (error) throw new InternalServerErrorException(error.message);

    return { data, total: count, page, limit };
  }

  async findOne(id: string) {
    const { data, error } = await this.supabase.client
      .from('teachers_with_stats')
      .select('*')
      .eq('id', id)
      .single(); 

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async findEvaluations(teacherId: string, page: number, limit: number) {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, count, error } = await this.supabase.client
      .from('evaluations')
      .select('*', { count: 'exact' })
      .eq('teacher_id', teacherId)
      .order('id', { ascending: false })
      .range(from, to);

    if (error) throw new InternalServerErrorException(error.message);

    return { data, total: count, page, limit };
  }
}