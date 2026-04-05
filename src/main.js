const currencySlots = {
  local: {
    input: document.querySelector('#local-currency'),
    select: document.querySelector('#local-select'),
    flag: document.querySelector('#local-flag'),
  },
  universal: {
    input: document.querySelector('#usd-currency'),
    select: document.querySelector('#universal-select'),
    flag: document.querySelector('#universal-flag'),
  },
  third: {
    input: document.querySelector('#cop-currency'),
    select: document.querySelector('#third-select'),
    flag: document.querySelector('#third-flag'),
  },
}

const ratesStatus = document.querySelector('#rates-status')

const currencyCatalog = [
  { code: 'GTQ', name: 'Quetzal guatemalteco', flag: '🇬🇹' },
  { code: 'USD', name: 'Dólar estadounidense', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'Libra esterlina', flag: '🇬🇧' },
  { code: 'MXN', name: 'Peso mexicano', flag: '🇲🇽' },
  { code: 'COP', name: 'Peso colombiano', flag: '🇨🇴' },
  { code: 'ARS', name: 'Peso argentino', flag: '🇦🇷' },
  { code: 'BRL', name: 'Real brasileño', flag: '🇧🇷' },
  { code: 'CLP', name: 'Peso chileno', flag: '🇨🇱' },
  { code: 'PEN', name: 'Sol peruano', flag: '🇵🇪' },
  { code: 'CAD', name: 'Dólar canadiense', flag: '🇨🇦' },
  { code: 'JPY', name: 'Yen japonés', flag: '🇯🇵' },
]

const fallbackRates = {
  GTQ: 7.8,
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  MXN: 17,
  COP: 3920,
  ARS: 950,
  BRL: 5,
  CLP: 920,
  PEN: 3.75,
  CAD: 1.37,
  JPY: 155,
}

const currencyByCode = Object.fromEntries(currencyCatalog.map((currency) => [currency.code, currency]))

const state = {
  currencies: {
    local: 'GTQ',
    universal: 'USD',
    third: 'COP',
  },
  rates: { ...fallbackRates },
  lastEditedSlot: 'universal',
  lastSourceValue: null,
}

const displayFormatter = new Intl.NumberFormat('es-GT', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const parseInputValue = (value) => {
  const normalizedValue = value.trim()

  if (!normalizedValue) {
    return Number.NaN
  }

  const hasComma = normalizedValue.includes(',')
  const hasDot = normalizedValue.includes('.')

  if (hasComma && hasDot) {
    const lastCommaIndex = normalizedValue.lastIndexOf(',')
    const lastDotIndex = normalizedValue.lastIndexOf('.')

    if (lastCommaIndex > lastDotIndex) {
      return Number.parseFloat(normalizedValue.replaceAll('.', '').replace(',', '.'))
    }

    return Number.parseFloat(normalizedValue.replaceAll(',', ''))
  }

  if (hasComma) {
    return Number.parseFloat(normalizedValue.replace(',', '.'))
  }

  return Number.parseFloat(normalizedValue)
}

const formatDisplayNumber = (value) => {
  if (!Number.isFinite(value)) {
    return ''
  }

  return displayFormatter.format(value)
}

const getRate = (code) => state.rates[code] ?? fallbackRates[code] ?? 1

const getCurrency = (code) => currencyByCode[code] ?? { flag: '🏳️', name: code, code }

const setStatus = (message, tone = 'neutral') => {
  if (!ratesStatus) {
    return
  }

  ratesStatus.textContent = message
  ratesStatus.dataset.tone = tone
}

const clearConvertedFields = (sourceField) => {
  Object.values(currencySlots).forEach((slot) => {
    if (slot.input !== sourceField) {
      slot.input.value = ''
    }
  })
}

const getSlotKey = (fieldElement) => Object.entries(currencySlots).find(([, slot]) => slot.input === fieldElement)?.[0]

const renderConversion = (sourceKey, sourceValue) => {
  if (!Number.isFinite(sourceValue)) {
    return
  }

  const sourceCode = state.currencies[sourceKey]
  const sourceRate = getRate(sourceCode)

  if (!Number.isFinite(sourceRate) || sourceRate <= 0) {
    return
  }

  const usdValue = sourceValue / sourceRate

  Object.entries(currencySlots).forEach(([key, slot]) => {
    const targetRate = getRate(state.currencies[key])
    const nextValue = usdValue * targetRate

    if (key === sourceKey) {
      if (document.activeElement !== slot.input) {
        slot.input.value = formatDisplayNumber(nextValue)
      }

      return
    }

    slot.input.value = formatDisplayNumber(nextValue)
  })
}

const updateFields = (sourceField, sourceValue) => {
  const numericValue = parseInputValue(sourceValue)

  if (Number.isNaN(numericValue)) {
    clearConvertedFields(sourceField)
    state.lastSourceValue = null

    return
  }

  const fieldKey = getSlotKey(sourceField)

  if (!fieldKey) {
    return
  }

  state.lastEditedSlot = fieldKey
  state.lastSourceValue = numericValue
  renderConversion(fieldKey, numericValue)
}

const createCurrencyOption = (currency, slotKey) => {
  const option = document.createElement('option')
  const isSelectedInSlot = state.currencies[slotKey] === currency.code
  const isSelectedElsewhere = Object.entries(state.currencies).some(
    ([otherSlotKey, selectedCurrency]) => otherSlotKey !== slotKey && selectedCurrency === currency.code,
  )

  option.value = currency.code
  option.textContent = `${currency.name} (${currency.code})`
  option.disabled = !isSelectedInSlot && isSelectedElsewhere
  option.selected = isSelectedInSlot

  return option
}

const syncCurrencySelects = () => {
  Object.entries(currencySlots).forEach(([slotKey, slot]) => {
    slot.select.innerHTML = ''

    currencyCatalog.forEach((currency) => {
      slot.select.appendChild(createCurrencyOption(currency, slotKey))
    })

    slot.select.value = state.currencies[slotKey]
  })
}

const syncCurrencyFlags = () => {
  Object.entries(currencySlots).forEach(([slotKey, slot]) => {
    const currency = getCurrency(state.currencies[slotKey])

    if (slot.flag) {
      slot.flag.textContent = currency.flag
      slot.flag.title = `${currency.name} (${currency.code})`
    }
  })
}

const updateCurrencySelection = (slotKey, nextCode) => {
  state.currencies[slotKey] = nextCode
  syncCurrencySelects()
  syncCurrencyFlags()

  if (Number.isFinite(state.lastSourceValue)) {
    renderConversion(state.lastEditedSlot, state.lastSourceValue)
  }
}

Object.entries(currencySlots).forEach(([slotKey, slot]) => {
  slot.input.addEventListener('input', (event) => {
    updateFields(event.target, event.target.value)
  })

  slot.input.addEventListener('focus', (event) => {
    const numericValue = parseInputValue(event.target.value)

    if (!Number.isNaN(numericValue)) {
      event.target.value = numericValue.toFixed(2)
      event.target.select()
    }
  })

  slot.input.addEventListener('blur', (event) => {
    const numericValue = parseInputValue(event.target.value)

    if (!Number.isNaN(numericValue)) {
      event.target.value = formatDisplayNumber(numericValue)
    }
  })

  slot.select.addEventListener('change', (event) => {
    updateCurrencySelection(slotKey, event.target.value)
  })
})

syncCurrencySelects()
syncCurrencyFlags()

const refreshRatesFromApi = async () => {
  setStatus('Cargando cotizaciones actuales...', 'neutral')

  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD')

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()
    const apiRates = data?.rates

    if (!apiRates) {
      throw new Error('Respuesta incompleta')
    }

    const nextRates = { ...fallbackRates }

    currencyCatalog.forEach(({ code }) => {
      const apiRate = apiRates[code]

      if (Number.isFinite(apiRate) && apiRate > 0) {
        nextRates[code] = apiRate
      }
    })

    nextRates.USD = 1
    state.rates = nextRates
    setStatus('Cotizaciones actualizadas con tasa actual.', 'success')

    if (Number.isFinite(state.lastSourceValue)) {
      renderConversion(state.lastEditedSlot, state.lastSourceValue)
    }
  } catch (error) {
    state.rates = { ...fallbackRates }
    setStatus('No se pudo cargar la tasa actual. Se usan cotizaciones de respaldo.', 'error')

    if (Number.isFinite(state.lastSourceValue)) {
      renderConversion(state.lastEditedSlot, state.lastSourceValue)
    }
  }
}

refreshRatesFromApi()
