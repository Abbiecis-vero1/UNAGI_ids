const API_BASE_URL = 'http://localhost:3000';

export const gameAPI = {
    
    async getLevelData(levelId) {
        try {
            
            const caseResponse = await fetch(`${API_BASE_URL}/cases/level/${levelId}`);
            const caseData = await caseResponse.json();
            
            
            const suspectsResponse = await fetch(`${API_BASE_URL}/suspects/case/${caseData.id}`);
            const suspects = await suspectsResponse.json();
            
            
            return {
                case: caseData,
                suspects: suspects
            };
            
        } catch (error) {
            console.error('Error loading level data:', error);
            return null;
        }
    },
    
    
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