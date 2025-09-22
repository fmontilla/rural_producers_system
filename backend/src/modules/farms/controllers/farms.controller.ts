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
import { FarmsService } from '../services/farms.service';
import { CreateFarmDto } from '../dto/create-farm.dto';
import { UpdateFarmDto } from '../dto/update-farm.dto';

@ApiTags('farms')
@Controller('farms')
export class FarmsController {
  constructor(private readonly farmsService: FarmsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma nova fazenda/propriedade' })
  @ApiResponse({ status: 201, description: 'Fazenda criada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou área inválida.' })
  @ApiResponse({ status: 404, description: 'Produtor não encontrado.' })
  create(@Body() createFarmDto: CreateFarmDto) {
    return this.farmsService.create(createFarmDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as fazendas' })
  @ApiResponse({ status: 200, description: 'Lista de fazendas retornada com sucesso.' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, description: 'Itens por página' })
  @ApiQuery({ name: 'search', required: false, description: 'Buscar por nome, cidade ou estado' })
  @ApiQuery({ name: 'producerId', required: false, description: 'Filtrar por produtor' })
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
    @Query('producerId') producerId?: string,
  ) {
    return this.farmsService.findAll({ page, limit, search, producerId });
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Obter estatísticas das fazendas' })
  @ApiResponse({ status: 200, description: 'Estatísticas das fazendas.' })
  async getStatistics() {
    const [totalFarms, totalHectares, areaStats, farmsByState] = await Promise.all([
      this.farmsService.getTotalFarmsCount(),
      this.farmsService.getTotalHectares(),
      this.farmsService.getAreaStatistics(),
      this.farmsService.getFarmsByState(),
    ]);

    return {
      totalFarms,
      totalHectares,
      areaStatistics: areaStats,
      farmsByState,
    };
  }

  @Get('by-producer/:producerId')
  @ApiOperation({ summary: 'Listar fazendas de um produtor específico' })
  @ApiResponse({ status: 200, description: 'Fazendas do produtor listadas.' })
  @ApiResponse({ status: 404, description: 'Produtor não encontrado.' })
  findByProducer(@Param('producerId') producerId: string) {
    return this.farmsService.findByProducer(producerId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar fazenda por ID' })
  @ApiResponse({ status: 200, description: 'Fazenda encontrada.' })
  @ApiResponse({ status: 404, description: 'Fazenda não encontrada.' })
  findOne(@Param('id') id: string) {
    return this.farmsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar dados da fazenda' })
  @ApiResponse({ status: 200, description: 'Fazenda atualizada com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou área inválida.' })
  @ApiResponse({ status: 404, description: 'Fazenda ou produtor não encontrado.' })
  update(@Param('id') id: string, @Body() updateFarmDto: UpdateFarmDto) {
    return this.farmsService.update(id, updateFarmDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover fazenda' })
  @ApiResponse({ status: 200, description: 'Fazenda removida com sucesso.' })
  @ApiResponse({ status: 404, description: 'Fazenda não encontrada.' })
  remove(@Param('id') id: string) {
    return this.farmsService.remove(id);
  }
}
