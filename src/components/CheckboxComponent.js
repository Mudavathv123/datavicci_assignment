import React, { useState, useEffect, useCallback } from 'react';
import './CheckboxComponent.css';

const CheckboxComponent = () => {
  const [checkboxData, setCheckboxData] = useState({
    selectAll: false,
    fruits: {
      checked: false,
      indeterminate: false,
      items: {
        apple: false,
        banana: false,
        orange: false,
        grape: false
      }
    },
    vegetables: {
      checked: false,
      indeterminate: false,
      items: {
        carrot: false,
        broccoli: false,
        spinach: false,
        tomato: false
      }
    }
  });

  // Update parent category state based on children
  const updateParentState = useCallback((category) => {
    const items = checkboxData[category].items;
    const checkedCount = Object.values(items).filter(Boolean).length;
    const totalCount = Object.keys(items).length;

    let newState = {
      checked: false,
      indeterminate: false
    };

    if (checkedCount === totalCount) {
      newState.checked = true;
      newState.indeterminate = false;
    } else if (checkedCount > 0) {
      newState.checked = false;
      newState.indeterminate = true;
    } else {
      newState.checked = false;
      newState.indeterminate = false;
    }

    setCheckboxData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        ...newState
      }
    }));
  }, [checkboxData]);

  // Update Select All state based on all categories
  const updateSelectAllState = useCallback(() => {
    const fruitsChecked = checkboxData.fruits.checked;
    const vegetablesChecked = checkboxData.vegetables.checked;
    
    setCheckboxData(prev => ({
      ...prev,
      selectAll: fruitsChecked && vegetablesChecked
    }));
  }, [checkboxData.fruits.checked, checkboxData.vegetables.checked]);

  // Handle Select All checkbox
  const handleSelectAll = (checked) => {
    const newFruitsItems = {};
    const newVegetablesItems = {};
    
    Object.keys(checkboxData.fruits.items).forEach(key => {
      newFruitsItems[key] = checked;
    });
    
    Object.keys(checkboxData.vegetables.items).forEach(key => {
      newVegetablesItems[key] = checked;
    });

    setCheckboxData(prev => ({
      selectAll: checked,
      fruits: {
        checked: checked,
        indeterminate: false,
        items: newFruitsItems
      },
      vegetables: {
        checked: checked,
        indeterminate: false,
        items: newVegetablesItems
      }
    }));
  };

  // Handle parent category checkbox
  const handleParentCategory = (category, checked) => {
    const newItems = {};
    Object.keys(checkboxData[category].items).forEach(key => {
      newItems[key] = checked;
    });

    setCheckboxData(prev => ({
      ...prev,
      [category]: {
        checked: checked,
        indeterminate: false,
        items: newItems
      }
    }));
  };

  // Handle individual item checkbox
  const handleItemChange = (category, item, checked) => {
    setCheckboxData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        items: {
          ...prev[category].items,
          [item]: checked
        }
      }
    }));
  };

  // Update parent states when children change
  useEffect(() => {
    updateParentState('fruits');
    updateParentState('vegetables');
  }, [checkboxData.fruits.items, checkboxData.vegetables.items, updateParentState]);

  // Update Select All when categories change
  useEffect(() => {
    updateSelectAllState();
  }, [checkboxData.fruits.checked, checkboxData.vegetables.checked, updateSelectAllState]);

  return (
    <section className="checkbox-section">
      <div className="checkbox-container">
        <h2 className="checkbox-title">Nested Checkbox Component</h2>
        <p className="checkbox-description">
          Test the nested checkbox functionality with Select All, parent categories, and individual items.
        </p>
        
        <div className="checkbox-wrapper">
          {/* Select All Checkbox */}
          <div className="checkbox-group select-all-group">
            <label className="checkbox-label select-all-label">
              <input
                type="checkbox"
                checked={checkboxData.selectAll}
                onChange={(e) => handleSelectAll(e.target.checked)}
                className="checkbox-input"
              />
              <span className="checkmark"></span>
              <span className="label-text">Select All</span>
            </label>
          </div>

          {/* Fruits Category */}
          <div className="checkbox-group category-group">
            <label className="checkbox-label category-label">
              <input
                type="checkbox"
                checked={checkboxData.fruits.checked}
                ref={(input) => {
                  if (input) {
                    input.indeterminate = checkboxData.fruits.indeterminate;
                  }
                }}
                onChange={(e) => handleParentCategory('fruits', e.target.checked)}
                className="checkbox-input"
              />
              <span className="checkmark"></span>
              <span className="label-text">Fruits</span>
            </label>
            
            <div className="items-container">
              {Object.entries(checkboxData.fruits.items).map(([item, checked]) => (
                <label key={item} className="checkbox-label item-label">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => handleItemChange('fruits', item, e.target.checked)}
                    className="checkbox-input"
                  />
                  <span className="checkmark"></span>
                  <span className="label-text">{item.charAt(0).toUpperCase() + item.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Vegetables Category */}
          <div className="checkbox-group category-group">
            <label className="checkbox-label category-label">
              <input
                type="checkbox"
                checked={checkboxData.vegetables.checked}
                ref={(input) => {
                  if (input) {
                    input.indeterminate = checkboxData.vegetables.indeterminate;
                  }
                }}
                onChange={(e) => handleParentCategory('vegetables', e.target.checked)}
                className="checkbox-input"
              />
              <span className="checkmark"></span>
              <span className="label-text">Vegetables</span>
            </label>
            
            <div className="items-container">
              {Object.entries(checkboxData.vegetables.items).map(([item, checked]) => (
                <label key={item} className="checkbox-label item-label">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => handleItemChange('vegetables', item, e.target.checked)}
                    className="checkbox-input"
                  />
                  <span className="checkmark"></span>
                  <span className="label-text">{item.charAt(0).toUpperCase() + item.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Status Display */}
        <div className="status-display">
          <h3>Current Status:</h3>
          <div className="status-grid">
            <div className="status-item">
              <strong>Select All:</strong> {checkboxData.selectAll ? '✅' : '❌'}
            </div>
            <div className="status-item">
              <strong>Fruits:</strong> {checkboxData.fruits.checked ? '✅' : checkboxData.fruits.indeterminate ? '⚠️' : '❌'}
            </div>
            <div className="status-item">
              <strong>Vegetables:</strong> {checkboxData.vegetables.checked ? '✅' : checkboxData.vegetables.indeterminate ? '⚠️' : '❌'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckboxComponent;
