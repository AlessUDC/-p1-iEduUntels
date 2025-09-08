document.getElementById('add-question').addEventListener('click', function() {
    const questionsContainer = document.getElementById('questions-container');
    const questionIndex = questionsContainer.children.length + 1;
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-form';
    questionDiv.innerHTML = `
        <div class="form-group">
            <label>Pregunta ${questionIndex}</label>
            <input type="text" placeholder="Texto de la pregunta" required>
        </div>
        
        <div class="form-group">
            <label>Tipo de respuesta</label>
            <select required>
                <option value="single">Opción única</option>
                <option value="multiple">Múltiple opción</option>
                <option value="text">Texto abierto</option>
                <option value="file">Archivo adjunto</option>
            </select>
        </div>
        
        <div class="form-group">
            <label>Puntos</label>
            <input type="number" min="1" max="10" value="1" required>
        </div>
        
        <div class="options-container">
            <div class="form-group">
                <input type="text" placeholder="Opción 1" required>
            </div>
            <div class="form-group">
                <input type="text" placeholder="Opción 2" required>
            </div>
            <button type="button" class="btn-secondary add-option">+ Añadir opción</button>
        </div>
        
        <hr>
    `;
    
    questionsContainer.appendChild(questionDiv);
});