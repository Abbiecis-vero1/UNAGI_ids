const API_BASE_URL = 'http://localhost:3000';

export const gameAPI = {
    // Obtener datos completos de un nivel
    async getLevelData(levelId) {
        try {
            // Primero obtener el caso del nivel
            const caseResponse = await fetch(`${API_BASE_URL}/cases/level/${levelId}`);
            const caseData = await caseResponse.json();
            
            // Luego obtener los sospechosos del caso
            const suspectsResponse = await fetch(`${API_BASE_URL}/suspects/case/${caseData.id}`);
            const suspects = await suspectsResponse.json();
            
            // Combinar datos
            return {
                case: caseData,
                suspects: suspects
            };
            
        } catch (error) {
            console.error('Error loading level data:', error);
            return null;
        }
    },
    
    // Obtener solo sospechosos de un caso
    async getSuspectsByCaseId(caseId) {
        try {
            const response = await fetch(`${API_BASE_URL}/suspects/case/${caseId}`);
            if (!response.ok) throw new Error('Error fetching suspects');
            return await response.json();
        } catch (error) {
            console.error('Error loading suspects:', error);
            return [];
        }
    },
    
    // Obtener caso por nivel (si tienes esta relación)
    async getCaseByLevel(levelId) {
        try {
            const response = await fetch(`${API_BASE_URL}/cases/level/${levelId}`);
            if (!response.ok) throw new Error('Error fetching case');
            return await response.json();
        } catch (error) {
            console.error('Error loading case:', error);
            return null;
        }
    }
};