import { DashboardService } from '../services/dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getDashboard(): Promise<{
        summary: {
            totalProducers: number;
            totalFarms: number;
            totalHectares: number;
            totalProductivity: number;
        };
        landUse: {
            totalArea: number;
            cultivableArea: number;
            vegetationArea: number;
            cultivablePercentage: number;
            vegetationPercentage: number;
        };
        distributions: {
            farmsByState: {
                label: any;
                value: number;
                percentage: number;
            }[];
            cultureTypes: {
                label: any;
                value: number;
                totalArea: number;
                percentage: number;
            }[];
            landUseChart: {
                label: string;
                value: number;
                percentage: number;
            }[];
        };
        harvestYears: {
            year: number;
            count: number;
            totalArea: number;
        }[];
        metrics: {
            averageFarmSize: number;
            averageProductivityPerHectare: number;
            farmsPerProducer: number;
        };
    }>;
    getRecentActivity(): Promise<{
        recentProducers: {
            id: string;
            name: string;
            type: "INDIVIDUAL" | "COMPANY";
            createdAt: Date;
        }[];
        recentFarms: {
            id: string;
            name: string;
            city: string;
            state: string;
            totalArea: number;
            producerName: string;
            createdAt: Date;
        }[];
        recentCrops: {
            id: string;
            cultureType: string;
            harvestYear: number;
            plantedArea: number;
            farmName: string;
            producerName: string;
            createdAt: Date;
        }[];
    }>;
}
