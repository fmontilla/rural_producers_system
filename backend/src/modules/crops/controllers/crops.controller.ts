import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { CropsService } from '../services/crops.service';
import { CreateCropDto } from '../dto/create-crop.dto';
import { UpdateCropDto } from '../dto/update-crop.dto';

@ApiTags('crops')
@Controller('crops')
export class CropsController {
  constructor(private readonly cropsService: CropsService) {}

  @Post()
  @ApiOperation({ summary: 'Registrar uma nova cultura/safra' })
  @ApiResponse({ status: 201, description: 'Cultura registrada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou área excede limite.' })
  @ApiResponse({ status: 404, description: 'Fazenda não encontrada.' })
  create(@Body() createCropDto: CreateCropDto) {
    return this.cropsService.create(createCropDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as culturas' })
  @ApiResponse({ status: 200, description: 'Lista de culturas retornada com sucesso.' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, description: 'Itens por página' })
  @ApiQuery({ name: 'search', required: false, description: 'Buscar por tipo de cultura' })
  @ApiQuery({ name: 'farmId', required: false, description: 'Filtrar por fazenda' })
  @ApiQuery({ name: 'harvestYear', required: false, description: 'Filtrar por ano da safra' })
  @ApiQuery({ name: 'cultureType', required: false, description: 'Filtrar por tipo de cultura' })
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
    @Query('farmId') farmId?: string,
    @Query('harvestYear') harvestYear?: number,
    @Query('cultureType') cultureType?: string,
  ) {
    return this.cropsService.findAll({ 
      page, 
      limit, 
      search, 
      farmId, 
      harvestYear: harvestYear ? Number(harvestYear) : undefined, 
      cultureType 
    });
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Obter estatísticas das culturas' })
  @ApiResponse({ status: 200, description: 'Estatísticas das culturas.' })
  async getStatistics() {
    const [cultureStats, yearStats, totalProductivity] = await Promise.all([
      this.cropsService.getCultureStatistics(),
      this.cropsService.getHarvestYearStatistics(),
      this.cropsService.getTotalProductivity(),
    ]);

    return {
      cultureStatistics: cultureStats,
      harvestYearStatistics: yearStats,
      totalProductivity,
    };
  }

  @Get('by-farm/:farmId')
  @ApiOperation({ summary: 'Listar culturas de uma fazenda específica' })
  @ApiResponse({ status: 200, description: 'Culturas da fazenda listadas.' })
  findByFarm(@Param('farmId') farmId: string) {
    return this.cropsService.findByFarm(farmId);
  }

  @Get('by-year/:year')
  @ApiOperation({ summary: 'Listar culturas de um ano específico' })
  @ApiResponse({ status: 200, description: 'Culturas do ano listadas.' })
  findByHarvestYear(@Param('year') year: number) {
    return this.cropsService.findByHarvestYear(Number(year));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar cultura por ID' })
  @ApiResponse({ status: 200, description: 'Cultura encontrada.' })
  @ApiResponse({ status: 404, description: 'Cultura não encontrada.' })
  findOne(@Param('id') id: string) {
    return this.cropsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar dados da cultura' })
  @ApiResponse({ status: 200, description: 'Cultura atualizada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou área excede limite.' })
  @ApiResponse({ status: 404, description: 'Cultura ou fazenda não encontrada.' })
  update(@Param('id') id: string, @Body() updateCropDto: UpdateCropDto) {
    return this.cropsService.update(id, updateCropDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover registro de cultura' })
  @ApiResponse({ status: 200, description: 'Cultura removida com sucesso.' })
  @ApiResponse({ status: 404, description: 'Cultura não encontrada.' })
  remove(@Param('id') id: string) {
    return this.cropsService.remove(id);
  }
}
