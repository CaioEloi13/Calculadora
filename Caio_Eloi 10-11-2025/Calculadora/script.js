class Calculadora {
  constructor() {
    this.display = document.getElementById('display');
    this.memIndicator = document.getElementById('mem-indicator');
    this.current = '0';
    this.previous = null;
    this.operation = null;
    this.waitingForOperand = false;
    this.memoria = 0;

    this.init();
    this.updateDisplay();
    this.updateMemIndicator();
  }

  init() {
    document.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => this.handleInput(btn.dataset));
    });
  }

  updateDisplay() {
    this.display.textContent = this.formatNumber(this.current);
  }

  formatNumber(num) {
    const n = parseFloat(num);
    if (isNaN(n)) return 'Error';
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "");
  }

  updateMemIndicator() {
    this.memIndicator.classList.toggle('active', this.memoria !== 0);
  }

  inputDigit(digito) {
    if (this.waitingForOperand) {
      this.current = digito;
      this.waitingForOperand = false;
    } else {
      this.current = this.current === '0' ? digito : this.current + digito;
    }
    this.updateDisplay();
  }

  inputDecimal() {
    if (this.waitingForOperand) {
      this.current = '0.';
      this.waitingForOperand = false;
    } else if (!this.current.includes('.')) {
      this.current += '.';
    }
    this.updateDisplay();
  }

  clear() {
    this.current = '0';
    this.previous = null;
    this.operation = null;
    this.waitingForOperand = false;
    this.updateDisplay();
  }

  clearEntry() {
    this.current = '0';
    this.updateDisplay();
  }

  performOperation(nextOperation) {
    const inputValue = parseFloat(this.current);

    if (this.previous === null) {
      this.previous = inputValue;
    } else if (this.operation) {
      this.calculate();
    }

    this.waitingForOperand = true;
    this.operation = nextOperation;
  }

  calculate() {
    if (!this.operation || this.previous === null) return;

    const a = this.previous;
    const b = parseFloat(this.current);
    const data = { a, b };

    fetch(`api/${this.operation}.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
      this.current = result.resultado.toString();
      this.previous = null;
      this.operation = null;
      this.waitingForOperand = true;
      this.updateDisplay();
    });
  }

  raizQuadrada() {
    const valor = parseFloat(this.current);
    fetch('api/raiz.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ valor })
    })
    .then(res => res.json())
    .then(result => {
      this.current = result.resultado.toString();
      this.updateDisplay();
    });
  }

  percent() {
    if (this.previous !== null) {
      const valor = parseFloat(this.current) / 100 * this.previous;
      this.current = valor.toString();
      this.updateDisplay();
    }
  }

  // Operações de memória
  async memoryRecall() {
    const res = await fetch('api/mr.php');
    const data = await res.json();
    this.memoria = data.memoria;
    this.current = this.memoria.toString();
    this.waitingForOperand = true;
    this.updateDisplay();
    this.updateMemIndicator();
  }

  async memoryClear() {
    await fetch('api/mc.php');
    this.memoria = 0;
    this.updateMemIndicator();
  }

  async memoryPlus() {
    const valor = parseFloat(this.current) || 0;
    const res = await fetch('api/mplus.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ valor })
    });
    const data = await res.json();
    this.memoria = data.memoria;
    this.updateMemIndicator();
  }

  async memoryMinus() {
    const valor = parseFloat(this.current) || 0;
    const res = await fetch('api/mminus.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ valor })
    });
    const data = await res.json();
    this.memoria = data.memoria;
    this.updateMemIndicator();
  }

  handleInput(data) {
    if (data.num !== undefined) this.inputDigit(data.num);
    else if (data.decimal !== undefined) this.inputDecimal();
    else if (data.ac !== undefined) this.clear();
    else if (data.c !== undefined) this.clearEntry();
    else if (data.op) this.performOperation(data.op);
    else if (data.igual !== undefined) this.calculate();
    else if (data.raiz !== undefined) this.raizQuadrada();
    else if (data.percent !== undefined) this.percent();
    else if (data.mrc !== undefined) this.memoryRecall();
    else if (data.mplus !== undefined) this.memoryPlus();
    else if (data.mminus !== undefined) this.memoryMinus();
    else if (data.off !== undefined) this.display.textContent = 'OFF';
  }
}


new Calculadora();