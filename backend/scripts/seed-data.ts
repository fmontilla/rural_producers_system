import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { ProducersService } from '../src/modules/producers/services/producers.service';
import { FarmsService } from '../src/modules/farms/services/farms.service';
import { CropsService } from '../src/modules/crops/services/crops.service';

interface SeedData {
  producers: any[];
  farms: any[];
  crops: any[];
}

const seedData: SeedData = {
  producers: [
    {
      cpfCnpj: '12345678901',
      name: 'João Silva Santos',
      email: 'joao.silva@email.com',
      phone: '11987654321',
      type: 'INDIVIDUAL',
    },
    {
      cpfCnpj: '23456789012',
      name: 'Maria Oliveira Costa',
      email: 'maria.oliveira@email.com',
      phone: '11876543210',
      type: 'INDIVIDUAL',
    },
    {
      cpfCnpj: '12345678000199',
      name: 'Agropecuária Moderna Ltda',
      email: 'contato@agromoderna.com.br',
      phone: '11765432109',
      type: 'COMPANY',
    },
    {
      cpfCnpj: '34567890123',
      name: 'Carlos Roberto Ferreira',
      email: 'carlos.ferreira@email.com',
      phone: '11654321098',
      type: 'INDIVIDUAL',
    },
    {
      cpfCnpj: '98765432000188',
      name: 'Fazendas Reunidas do Sul S.A.',
      email: 'admin@fazendassul.com.br',
      phone: '11543210987',
      type: 'COMPANY',
    },
  ],
  farms: [
    {
      name: 'Fazenda Santa Rita',
      city: 'Uberlândia',
      state: 'MG',
      totalArea: 500.0,
      cultivableArea: 350.0,
      vegetationArea: 100.0,
    },
    {
      name: 'Sítio Boa Vista',
      city: 'Ribeirão Preto',
      state: 'SP',
      totalArea: 250.0,
      cultivableArea: 180.0,
      vegetationArea: 50.0,
    },
    {
      name: 'Fazenda Esperança',
      city: 'Campo Grande',
      state: 'MS',
      totalArea: 1200.0,
      cultivableArea: 900.0,
      vegetationArea: 200.0,
    },
    {
      name: 'Propriedade São José',
      city: 'Londrina',
      state: 'PR',
      totalArea: 800.0,
      cultivableArea: 600.0,
      vegetationArea: 150.0,
    },
    {
      name: 'Fazenda Progresso',
      city: 'Sorriso',
      state: 'MT',
      totalArea: 2000.0,
      cultivableArea: 1500.0,
      vegetationArea: 300.0,
    },
    {
      name: 'Chácara Bela Vista',
      city: 'Goiânia',
      state: 'GO',
      totalArea: 150.0,
      cultivableArea: 100.0,
      vegetationArea: 30.0,
    },
  ],
  crops: [
    {
      harvestYear: 2024,
      cultureType: 'Soja',
      plantedArea: 200.0,
      plantedDate: '2024-09-15',
      harvestDate: '2025-02-15',
      productivity: 3.2,
    },
    {
      harvestYear: 2024,
      cultureType: 'Milho',
      plantedArea: 150.0,
      plantedDate: '2024-10-01',
      harvestDate: '2025-03-01',
      productivity: 8.5,
    },
    {
      harvestYear: 2024,
      cultureType: 'Soja',
      plantedArea: 600.0,
      plantedDate: '2024-09-20',
      harvestDate: '2025-02-20',
      productivity: 3.0,
    },
    {
      harvestYear: 2024,
      cultureType: 'Milho',
      plantedArea: 300.0,
      plantedDate: '2024-10-10',
      harvestDate: '2025-03-10',
      productivity: 7.8,
    },
    {
      harvestYear: 2024,
      cultureType: 'Algodão',
      plantedArea: 800.0,
      plantedDate: '2024-11-01',
      harvestDate: '2025-07-01',
      productivity: 4.2,
    },
    {
      harvestYear: 2023,
      cultureType: 'Soja',
      plantedArea: 180.0,
      plantedDate: '2023-09-10',
      harvestDate: '2024-02-10',
      productivity: 3.1,
    },
    {
      harvestYear: 2023,
      cultureType: 'Café',
      plantedArea: 80.0,
      plantedDate: '2023-03-01',
      harvestDate: '2023-09-01',
      productivity: 25.0,
    },
    {
      harvestYear: 2024,
      cultureType: 'Cana-de-açúcar',
      plantedArea: 700.0,
      plantedDate: '2024-04-01',
      harvestDate: '2025-08-01',
      productivity: 85.0,
    },
  ],
};

async function seed() {
  console.log('Iniciando o seeding do banco de dados...');

  const app = await NestFactory.createApplicationContext(AppModule);
  
  const producersService = app.get(ProducersService);
  const farmsService = app.get(FarmsService);
  const cropsService = app.get(CropsService);

  try {
    console.log('Limpando dados existentes...');
    
    console.log('Criando produtores...');
    const createdProducers = [];
    for (const producerData of seedData.producers) {
      try {
        const producer = await producersService.create(producerData);
        createdProducers.push(producer);
        console.log(` Criado: ${producer.name}`);
      } catch (error) {
        console.log(` Erro ao criar ${producerData.name}: ${error.message}`);
      }
    }

    console.log('Criando fazendas...');
    const createdFarms = [];
    for (let i = 0; i < seedData.farms.length; i++) {
      const farmData = seedData.farms[i];
      const producer = createdProducers[i % createdProducers.length];
      
      try {
        const farm = await farmsService.create({
          ...farmData,
          producerId: producer.id,
        });
        createdFarms.push(farm);
        console.log(` Criada: ${farm.name} (${producer.name})`);
      } catch (error) {
        console.log(` Erro ao criar ${farmData.name}: ${error.message}`);
      }
    }

    console.log('Criando culturas...');
    for (let i = 0; i < seedData.crops.length; i++) {
      const cropData = seedData.crops[i];
      const farm = createdFarms[i % createdFarms.length];
      
      try {
        const crop = await cropsService.create({
          ...cropData,
          farmId: farm.id,
        });
        console.log(` Criada: ${crop.cultureType} ${crop.harvestYear} (${farm.name})`);
      } catch (error) {
        console.log(` Erro ao criar cultura ${cropData.cultureType}: ${error.message}`);
      }
    }

    console.log('Seeding concluído com sucesso!');
    console.log('Resumo:');
    console.log(`   - ${createdProducers.length} produtores criados`);
    console.log(`   - ${createdFarms.length} fazendas criadas`);
    console.log(`   - ${seedData.crops.length} culturas criadas`);
    
  } catch (error) {
    console.error('Erro durante o seeding:', error);
  } finally {
    await app.close();
  }
}

seed().catch((error) => {
  console.error('Falha no seeding:', error);
  process.exit(1);
});
