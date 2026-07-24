const fs = require('fs');
const file = 'src/repositories/mock/MockProductRepository.ts';
let code = fs.readFileSync(file, 'utf8');

// Replace the getList filter logic
const oldLogic = `let result = [...mockProducts].filter(p => p.type === 'supplement');`;
const newLogic = `let result = [...mockProducts];
    
    // Default to supplement if type is not specified, but let type filter override it
    if (filters && filters.type) {
      result = result.filter(p => p.type === filters.type);
    } else {
      result = result.filter(p => p.type === 'supplement');
    }`;
code = code.replace(oldLogic, newLogic);

// Replace the taskIds, stateIds, audienceIds filters to check for supplement products
const oldTasks = `if (filters.tasks && filters.tasks.length > 0) {
        result = result.filter(p => filters.tasks!.some(taskId => p.taskIds.includes(taskId)));
      }
      if (filters.states && filters.states.length > 0) {
        result = result.filter(p => filters.states!.some(stateId => p.stateIds.includes(stateId)));
      }
      if (filters.audiences && filters.audiences.length > 0) {
        result = result.filter(p => filters.audiences!.some(audId => p.audienceIds.includes(audId)));
      }`;

const newTasks = `if (filters.tasks && filters.tasks.length > 0) {
        result = result.filter(p => p.type === 'supplement' && filters.tasks!.some(taskId => p.taskIds.includes(taskId)));
      }
      if (filters.states && filters.states.length > 0) {
        result = result.filter(p => p.type === 'supplement' && filters.states!.some(stateId => p.stateIds.includes(stateId)));
      }
      if (filters.audiences && filters.audiences.length > 0) {
        result = result.filter(p => p.type === 'supplement' && filters.audiences!.some(audId => p.audienceIds.includes(audId)));
      }
      
      if (filters.availability) {
        if (filters.availability === 'in_stock') {
          result = result.filter(p => p.variants?.some(v => v.stockStatus === 'in_stock' || v.stockStatus === 'preorder' || v.stock > 0));
        } else if (filters.availability === 'preorder') {
          result = result.filter(p => p.type === 'eco' && p.availableForPreorder);
        }
      }
      
      if (filters.delivery) {
        result = result.filter(p => p.type === 'eco' && p.deliveryProfile === filters.delivery);
      }
      
      if (filters.coldChain === 'true') {
        result = result.filter(p => p.type === 'eco' && p.requiresColdChain);
      }`;
code = code.replace(oldTasks, newTasks);

// Fix getRelatedProducts
const oldRelated = `.filter(p => p.id !== productId && p.type === 'supplement')`;
const newRelated = `.filter(p => p.id !== productId)`;
code = code.replace(oldRelated, newRelated);

// Update imports
code = code.replace("ProductIngredient } from '../../domain/product/types';", "ProductIngredient, isSupplementProduct, isEcoProduct } from '../../domain/product/types';");

fs.writeFileSync(file, code);
