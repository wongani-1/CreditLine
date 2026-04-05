import { useMemo, useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { borrowers } from '../data/mockData'
import { appendNotification, createCustomerNotification } from '../utils/notifications'

const PRIMARY = '#7B1C3A'
const PRIMARY_DARK = '#5a1229'
const CUSTOMER_RECORDS_STORAGE_KEY = 'credit-line-customers'
const DEFAULT_MAP_CENTER = { lat: -13.9626, lng: 33.7741 }

const INITIAL_FORM = {
  salutation: '',
  firstName: '',
  middleName: '',
  lastName: '',
  gender: '',
  dob: '',
  nationality: '',
  phone: '',
  phone2: '',
  email: '',
  nokName: '',
  nokPhone: '',
  nokRelationship: '',
  mapsUrl: '',
  latitude: '',
  longitude: '',
  latlon: '',
  country: '',
  city: '',
  district: '',
  residentialStatus: '',
  residencyType: '',
  idType: '',
  idNumber: '',
  idIssue: '',
  idExpiry: '',
  maritalStatus: '',
  employeeStatus: '',
  employerName: '',
  employmentDate: '',
  employmentCategory: '',
  employeeNumber: '',
  position: '',
  salaryRange: '',
  colleagueName: '',
  colleagueContact: '',
  businessName: '',
  businessStartDate: '',
  businessNature: '',
  turnoverRange: '',
  businessAddress: '',
}

const styles = {
  app: {
    background: '#f4f4f6',
    fontFamily: "'Segoe UI', sans-serif",
    color: '#1a1a1a',
  },
  formShell: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  },
  form: {
    width: '100%',
    maxWidth: '100%',
    margin: '0 auto',
    padding: '24px 0 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    border: '1px solid #e0dfe6',
    borderRadius: '16px',
    background: '#fff',
    padding: '20px',
    boxShadow: '0 10px 30px rgba(17, 24, 39, 0.05)',
  },
  sectionTitle: {
    fontSize: '15px',
    fontWeight: 700,
    color: '#1a1a1a',
    marginBottom: '4px',
    letterSpacing: '0.01em',
  },
  grid: {
    display: 'grid',
    gap: '12px',
  },
  grid2: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },
  grid3: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  },
  grid4: {
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  },
  input: {
    width: '100%',
    padding: '14px 14px',
    border: '1.5px solid #d0d0d8',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    background: '#fff',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    color: '#1a1a1a',
  },
  select: {
    width: '100%',
    padding: '14px 14px',
    border: '1.5px solid #d0d0d8',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    background: '#fff',
    boxSizing: 'border-box',
    appearance: 'none',
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")",
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 14px center',
    color: '#1a1a1a',
    cursor: 'pointer',
  },
  primaryBtn: {
    width: '100%',
    padding: '15px',
    background: PRIMARY,
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    cursor: 'pointer',
    textTransform: 'uppercase',
    transition: 'background 0.2s',
  },
  secondaryBtn: {
    width: '100%',
    padding: '13px',
    background: '#fff',
    color: PRIMARY,
    border: `1.5px solid ${PRIMARY}`,
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    cursor: 'pointer',
    textTransform: 'uppercase',
  },
  tabRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    borderRadius: '8px',
    overflow: 'hidden',
    border: `1.5px solid ${PRIMARY}`,
  },
  tab: {
    padding: '13px',
    fontSize: '13px',
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    border: 'none',
    cursor: 'pointer',
    transition: 'background 0.2s, color 0.2s',
  },
  tabActive: {
    background: PRIMARY,
    color: '#fff',
  },
  tabInactive: {
    background: '#1a1a1a',
    color: '#fff',
  },
  signatureBox: {
    border: '1.5px solid #d0d0d8',
    borderRadius: '8px',
    background: '#fff',
    overflow: 'hidden',
    cursor: 'crosshair',
  },
  statusText: {
    fontSize: '12px',
    color: '#888',
    marginTop: '-4px',
  },
  fieldGroup: {
    display: 'grid',
    gap: '8px',
  },
  fieldLabel: {
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#6b7280',
  },
  ageCard: {
    border: '1px solid #e2dbe0',
    borderRadius: '12px',
    background: '#f9f6f7',
    padding: '14px',
    display: 'grid',
    alignContent: 'center',
  },
  ageValue: {
    marginTop: '4px',
    fontSize: '22px',
    fontWeight: 700,
    color: '#1a1a1a',
  },
  locationActions: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '12px',
  },
  previewMap: {
    width: '100%',
    height: '220px',
    border: '1px solid #d0d0d8',
    borderRadius: '10px',
  },
  submitBtn: {
    width: '100%',
    padding: '16px',
    background: PRIMARY,
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    marginTop: '8px',
    transition: 'background 0.2s',
  },
  searchResults: {
    display: 'grid',
    gap: '10px',
  },
  searchResultCard: {
    border: '1px solid #e3dfe4',
    borderRadius: '10px',
    background: '#fafafa',
    padding: '10px 12px',
    display: 'grid',
    gap: '2px',
  },
  searchResultButton: {
    width: '100%',
    border: 'none',
    background: 'transparent',
    padding: 0,
    textAlign: 'left',
    cursor: 'pointer',
  },
  detailsPanel: {
    border: '1px solid #e0dfe6',
    borderRadius: '12px',
    background: '#fff',
    padding: '14px',
    marginTop: '6px',
  },
  detailsTitle: {
    fontSize: '14px',
    fontWeight: 700,
    color: '#111827',
    margin: 0,
  },
  detailsGrid: {
    display: 'grid',
    gap: '10px',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    marginTop: '10px',
  },
  detailsItem: {
    border: '1px solid #ececf0',
    borderRadius: '10px',
    padding: '10px',
    background: '#fafafa',
  },
  detailsItemLabel: {
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#6b7280',
  },
  detailsItemValue: {
    marginTop: '4px',
    fontSize: '13px',
    color: '#111827',
    wordBreak: 'break-word',
  },
  detailsActions: {
    marginTop: '10px',
    display: 'grid',
    gap: '10px',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },
  editBanner: {
    border: `1.5px solid ${PRIMARY}`,
    borderRadius: '12px',
    background: '#fff7fa',
    padding: '12px 14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    flexWrap: 'wrap',
  },
  editBannerTitle: {
    margin: 0,
    fontSize: '13px',
    fontWeight: 700,
    color: '#5a1229',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  editBannerMeta: {
    marginTop: '2px',
    fontSize: '13px',
    color: '#7a2a45',
  },
  editBannerBtn: {
    border: `1.5px solid ${PRIMARY}`,
    background: '#fff',
    color: PRIMARY,
    borderRadius: '8px',
    padding: '8px 12px',
    fontSize: '12px',
    fontWeight: 700,
    cursor: 'pointer',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  resultName: {
    fontSize: '14px',
    fontWeight: 700,
    color: '#111827',
  },
  resultMeta: {
    fontSize: '12px',
    color: '#6b7280',
  },
}

const responsiveCss = `
  .creditline-page .creditline-form-grid {
    display: grid;
    gap: 12px;
  }

  .creditline-page .creditline-grid-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .creditline-page .creditline-grid-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .creditline-page .creditline-grid-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  @media (max-width: 1024px) {
    .creditline-page .creditline-grid-3,
    .creditline-page .creditline-grid-4 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 720px) {
    .creditline-page .creditline-form {
      padding: 16px 0 40px;
      gap: 16px;
    }

    .creditline-page .creditline-section {
      padding: 16px;
      border-radius: 14px;
    }

    .creditline-page .creditline-grid-2,
    .creditline-page .creditline-grid-3,
    .creditline-page .creditline-grid-4,
    .creditline-page .creditline-tabs {
      grid-template-columns: 1fr;
    }

    .creditline-page .creditline-location-actions {
      grid-template-columns: 1fr;
    }

  }
`

function parseCoordinatesFromMapsUrl(url) {
  if (!url) return null

  const atPattern = /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/
  const atMatch = url.match(atPattern)
  if (atMatch) {
    return {
      latitude: Number.parseFloat(atMatch[1]),
      longitude: Number.parseFloat(atMatch[2]),
    }
  }

  try {
    const parsedUrl = new URL(url)
    const queryValue = parsedUrl.searchParams.get('q') || parsedUrl.searchParams.get('query') || parsedUrl.searchParams.get('ll')
    if (!queryValue) return null

    const queryPattern = /(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/
    const queryMatch = queryValue.match(queryPattern)
    if (!queryMatch) return null

    return {
      latitude: Number.parseFloat(queryMatch[1]),
      longitude: Number.parseFloat(queryMatch[2]),
    }
  } catch {
    return null
  }
}

function borrowerDisplayName(borrower) {
  return [borrower?.firstName, borrower?.lastName].filter(Boolean).join(' ').trim() || 'Unnamed Borrower'
}

function toBorrowerRecord(record, index) {
  const firstName = (record.firstName || '').trim()
  const lastName = (record.lastName || '').trim()

  const details = [
    { label: 'Borrower ID', value: record.borrowerId || `BR-LCL-${String(index + 1).padStart(4, '0')}` },
    { label: 'First Name', value: firstName || 'N/A' },
    { label: 'Last Name', value: lastName || 'N/A' },
    { label: 'Phone', value: record.phone || 'No phone' },
    { label: 'Secondary Phone', value: record.phone2 || 'N/A' },
    { label: 'Email', value: record.email || 'N/A' },
    { label: 'Gender', value: record.gender || 'N/A' },
    { label: 'Date of Birth', value: record.dob || 'N/A' },
    { label: 'Nationality', value: record.nationality || 'N/A' },
    { label: 'Country', value: record.country || 'N/A' },
    { label: 'City', value: record.city || 'N/A' },
    { label: 'District', value: record.district || 'N/A' },
    { label: 'Residential Status', value: record.residentialStatus || 'N/A' },
    { label: 'ID Type', value: record.idType || 'N/A' },
    { label: 'ID Number', value: record.idNumber || 'N/A' },
    { label: 'Employment Type', value: record.employmentType || 'N/A' },
    { label: 'Position', value: record.position || record.businessNature || 'N/A' },
  ]

  return {
    id: details[0].value,
    firstName,
    lastName,
    phone: record.phone || 'No phone',
    source: 'Saved locally',
    storageIndex: index,
    rawRecord: record,
    details,
  }
}

function loadSavedBorrowers() {
  try {
    const records = JSON.parse(localStorage.getItem(CUSTOMER_RECORDS_STORAGE_KEY) || '[]')
    return records.map((record, index) => toBorrowerRecord(record, index))
  } catch {
    return []
  }
}

const Field = ({ id, placeholder, type = 'text', value, onChange, required = false }) => (
  <input
    id={id}
    style={styles.input}
    type={type}
    placeholder={placeholder}
    value={value || ''}
    onChange={(event) => onChange && onChange(event.target.value)}
    onFocus={(event) => {
      event.target.style.borderColor = PRIMARY
    }}
    onBlur={(event) => {
      event.target.style.borderColor = '#d0d0d8'
    }}
    required={required}
  />
)

const Select = ({ placeholder, options = [], value, onChange }) => (
  <select
    style={styles.select}
    value={value || ''}
    onChange={(event) => onChange && onChange(event.target.value)}
    onFocus={(event) => {
      event.target.style.borderColor = PRIMARY
    }}
    onBlur={(event) => {
      event.target.style.borderColor = '#d0d0d8'
    }}
  >
    <option value="" disabled>
      {placeholder}
    </option>
    {options.map((option) => (
      <option key={option} value={option}>
        {option}
      </option>
    ))}
  </select>
)

const Btn = ({ label, onClick, type = 'button' }) => (
  <button
    type={type}
    style={styles.primaryBtn}
    onClick={onClick}
    onMouseEnter={(event) => {
      event.currentTarget.style.background = PRIMARY_DARK
    }}
    onMouseLeave={(event) => {
      event.currentTarget.style.background = PRIMARY
    }}
  >
    {label}
  </button>
)

function SignatureCanvas({ canvasRef }) {
  const drawing = useRef(false)

  const getPos = (event, canvas) => {
    const rect = canvas.getBoundingClientRect()
    const source = event.touches ? event.touches[0] : event
    return {
      x: source.clientX - rect.left,
      y: source.clientY - rect.top,
    }
  }

  const start = (event) => {
    drawing.current = true
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    const position = getPos(event, canvas)
    context.beginPath()
    context.moveTo(position.x, position.y)
  }

  const draw = (event) => {
    if (!drawing.current) return

    if (event.cancelable) {
      event.preventDefault()
    } else if (event.nativeEvent?.cancelable) {
      event.nativeEvent.preventDefault()
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    context.lineWidth = 2.5
    context.lineCap = 'round'
    context.strokeStyle = '#1a1a1a'
    const position = getPos(event, canvas)
    context.lineTo(position.x, position.y)
    context.stroke()
  }

  const stop = () => {
    drawing.current = false
  }

  return (
    <canvas
      ref={canvasRef}
      width={448}
      height={160}
      style={{ display: 'block', width: '100%', touchAction: 'none' }}
      onMouseDown={start}
      onMouseMove={draw}
      onMouseUp={stop}
      onMouseLeave={stop}
      onTouchStart={start}
      onTouchMove={draw}
      onTouchEnd={stop}
    />
  )
}

export default function CustomersPage() {
  const { outlet } = useOutletContext() || {}
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBorrower, setSelectedBorrower] = useState(null)
  const [form, setForm] = useState(INITIAL_FORM)
  const [employmentTab, setEmploymentTab] = useState('employed')
  const [incomeFile, setIncomeFile] = useState(null)
  const [customerPhoto, setCustomerPhoto] = useState(null)
  const [editingStorageIndex, setEditingStorageIndex] = useState(null)
  const [editingSource, setEditingSource] = useState('')
  const [savedBorrowers, setSavedBorrowers] = useState(() => loadSavedBorrowers())
  const [isLocating, setIsLocating] = useState(false)
  const [locationError, setLocationError] = useState('')
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)
  const customerPhotoInputRef = useRef(null)

  const set = (key) => (value) => setForm((current) => ({ ...current, [key]: value }))

  const setCoordinates = (latitude, longitude) => {
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return

    const nextLatitude = latitude.toFixed(6)
    const nextLongitude = longitude.toFixed(6)

    setForm((current) => ({
      ...current,
      latitude: nextLatitude,
      longitude: nextLongitude,
      latlon: `${nextLatitude}, ${nextLongitude}`,
    }))
  }

  const openGoogleMapsPicker = () => {
    const latitude = form.latitude || DEFAULT_MAP_CENTER.lat
    const longitude = form.longitude || DEFAULT_MAP_CENTER.lng
    const targetUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
    window.open(targetUrl, '_blank', 'noopener,noreferrer')
  }

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported on this browser.')
      return
    }

    setLocationError('')
    setIsLocating(true)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates(position.coords.latitude, position.coords.longitude)
        setIsLocating(false)
      },
      () => {
        setLocationError('Unable to fetch location. Check permission settings and try again.')
        setIsLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const handleMapsUrlChange = (value) => {
    set('mapsUrl')(value)

    if (!value.trim()) {
      setLocationError('')
      return
    }

    const coordinates = parseCoordinatesFromMapsUrl(value)
    if (!coordinates) {
      setLocationError('Could not read coordinates from this URL yet.')
      return
    }

    setLocationError('')
    setCoordinates(coordinates.latitude, coordinates.longitude)
  }

  const openCustomerCamera = () => {
    customerPhotoInputRef.current?.click()
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    context.clearRect(0, 0, canvas.width, canvas.height)
  }

  const startEditingBorrower = (borrower) => {
    if (!borrower) return

    const nextForm = {
      ...INITIAL_FORM,
      ...(borrower.rawRecord || {
        firstName: borrower.firstName || '',
        lastName: borrower.lastName || '',
        phone: borrower.phone,
      }),
    }

    setForm(nextForm)
    setEmploymentTab(nextForm.employmentType === 'business' ? 'business' : 'employed')
    setIncomeFile(nextForm.incomeFile || null)
    setCustomerPhoto(nextForm.customerPhoto || null)
    setEditingStorageIndex(Number.isInteger(borrower.storageIndex) ? borrower.storageIndex : null)
    setEditingSource(borrower.source)
    setSearchQuery(borrowerDisplayName(borrower))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const stopEditingBorrower = () => {
    setEditingStorageIndex(null)
    setEditingSource('')
    setForm(INITIAL_FORM)
    setEmploymentTab('employed')
    setIncomeFile(null)
    setCustomerPhoto(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const existingRecords = JSON.parse(localStorage.getItem(CUSTOMER_RECORDS_STORAGE_KEY) || '[]')
    const activeRecord = Number.isInteger(editingStorageIndex) ? existingRecords[editingStorageIndex] : null

    const record = {
      ...form,
      employmentType: employmentTab,
      incomeFile,
      customerPhoto,
      borrowerId: activeRecord?.borrowerId,
      submittedAt: new Date().toISOString(),
    }

    const nextRecords = Number.isInteger(editingStorageIndex)
      ? existingRecords.map((entry, index) => (index === editingStorageIndex ? record : entry))
      : [record, ...existingRecords]

    localStorage.setItem(CUSTOMER_RECORDS_STORAGE_KEY, JSON.stringify(nextRecords))
    setSavedBorrowers(nextRecords.map((entry, index) => toBorrowerRecord(entry, index)))
    appendNotification(
      createCustomerNotification({
        firstName: form.firstName,
        lastName: form.lastName,
        outlet: outlet || 'Selected outlet',
      })
    )

    const refreshedSelection = toBorrowerRecord(
      record,
      Number.isInteger(editingStorageIndex) ? editingStorageIndex : 0
    )
    setSelectedBorrower(refreshedSelection)
    setEditingStorageIndex(null)
    setEditingSource('')

    window.alert(Number.isInteger(editingStorageIndex) ? 'Customer updated successfully.' : 'Customer saved successfully.')
    console.log('Saved customer record:', record)
  }

  const borrowerResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return []

    const seededBorrowers = borrowers.map((borrower) => ({
      ...borrower,
      source: 'Existing portfolio',
      storageIndex: null,
      rawRecord: {
        firstName: borrower.firstName,
        lastName: borrower.lastName,
        phone: borrower.phone,
      },
      details: [
        { label: 'Borrower ID', value: borrower.id },
        { label: 'First Name', value: borrower.firstName || 'N/A' },
        { label: 'Last Name', value: borrower.lastName || 'N/A' },
        { label: 'Phone', value: borrower.phone },
        { label: 'Secondary Phone', value: 'N/A' },
        { label: 'Email', value: 'N/A' },
        { label: 'Gender', value: 'N/A' },
        { label: 'Date of Birth', value: 'N/A' },
        { label: 'Nationality', value: 'N/A' },
        { label: 'Country', value: 'N/A' },
        { label: 'City', value: 'N/A' },
        { label: 'District', value: 'N/A' },
        { label: 'Residential Status', value: 'N/A' },
        { label: 'ID Type', value: 'N/A' },
        { label: 'ID Number', value: 'N/A' },
        { label: 'Employment Type', value: 'N/A' },
        { label: 'Position', value: 'N/A' },
      ],
    }))
    const combined = [...savedBorrowers, ...seededBorrowers]

    return combined.filter((borrower) => {
      const fullName = borrowerDisplayName(borrower).toLowerCase()
      return (
        fullName.includes(query) ||
        (borrower.firstName || '').toLowerCase().includes(query) ||
        (borrower.lastName || '').toLowerCase().includes(query) ||
        borrower.phone.toLowerCase().includes(query) ||
        borrower.id.toLowerCase().includes(query)
      )
    })
  }, [savedBorrowers, searchQuery])

  const displayedBorrowerDetails = useMemo(() => {
    if (!selectedBorrower) return null

    return borrowerResults.find((borrower) => borrower.id === selectedBorrower.id && borrower.source === selectedBorrower.source)
      || selectedBorrower
  }, [borrowerResults, selectedBorrower])

  const customerAge = form.dob
    ? new Date().getFullYear() - new Date(form.dob).getFullYear() - (new Date() < new Date(new Date(form.dob).setFullYear(new Date().getFullYear())) ? 1 : 0)
    : ''

  return (
    <div style={styles.app} className="creditline-page">
      <style>{responsiveCss}</style>

      <div style={styles.formShell}>
        <form style={styles.form} className="creditline-form" onSubmit={handleSubmit}>
          {editingSource ? (
            <section style={styles.editBanner}>
              <div>
                <p style={styles.editBannerTitle}>Edit mode active</p>
                <p style={styles.editBannerMeta}>
                  Editing {borrowerDisplayName({ firstName: form.firstName, lastName: form.lastName }) || borrowerDisplayName(selectedBorrower) || 'customer'} from {editingSource}
                </p>
              </div>
              <button type="button" style={styles.editBannerBtn} onClick={stopEditingBorrower}>
                Cancel edit
              </button>
            </section>
          ) : null}

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Search Existing Borrower</p>
            <Field
              placeholder="Search by borrower ID, name, or phone"
              value={searchQuery}
              onChange={setSearchQuery}
            />

            {searchQuery.trim() ? (
              borrowerResults.length ? (
                <div style={styles.searchResults}>
                  {borrowerResults.map((borrower, index) => (
                    <div key={`${borrower.id}-${index}`} style={styles.searchResultCard}>
                      <button
                        type="button"
                        style={styles.searchResultButton}
                        onClick={() => setSelectedBorrower(borrower)}
                      >
                        <p style={styles.resultName}>{borrowerDisplayName(borrower)}</p>
                        <p style={styles.resultMeta}>{borrower.phone}</p>
                        <p style={styles.resultMeta}>
                          {borrower.id} • {borrower.source}
                        </p>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={styles.statusText}>No matching borrower found.</p>
              )
            ) : (
              <p style={styles.statusText}>Type to search saved and existing borrowers.</p>
            )}

            {displayedBorrowerDetails ? (
              <div style={styles.detailsPanel}>
                <p style={styles.detailsTitle}>{borrowerDisplayName(displayedBorrowerDetails)} details</p>
                <div style={styles.detailsGrid}>
                  {displayedBorrowerDetails.details?.map((detail) => (
                    <div key={detail.label} style={styles.detailsItem}>
                      <p style={styles.detailsItemLabel}>{detail.label}</p>
                      <p style={styles.detailsItemValue}>{detail.value || 'N/A'}</p>
                    </div>
                  ))}
                </div>
                <div style={styles.detailsActions}>
                  <Btn label="Edit Customer Details" onClick={() => startEditingBorrower(displayedBorrowerDetails)} />
                  {editingSource ? (
                    <button type="button" style={styles.secondaryBtn} onClick={stopEditingBorrower}>
                      Cancel Edit
                    </button>
                  ) : null}
                </div>
              </div>
            ) : null}
          </section>

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Basic Information</p>
            <div style={styles.grid} className="creditline-form-grid creditline-grid-3">
              <Select placeholder="Salutation" options={['Mr', 'Mrs', 'Ms', 'Dr', 'Prof']} value={form.salutation} onChange={set('salutation')} />
              <Field placeholder="First name" value={form.firstName} onChange={set('firstName')} required />
              <Field placeholder="Middle name" value={form.middleName} onChange={set('middleName')} />
              <Field placeholder="Last name" value={form.lastName} onChange={set('lastName')} required />
              <Select placeholder="Gender" options={['Male', 'Female', 'Other', 'Prefer not to say']} value={form.gender} onChange={set('gender')} />
              <Select placeholder="Nationality" options={['Malawian', 'Zambian', 'Zimbabwean', 'South African', 'Other']} value={form.nationality} onChange={set('nationality')} />
              <div style={{ ...styles.fieldGroup, gridColumn: 'span 2' }}>
                <label htmlFor="dob" style={styles.fieldLabel}>
                  Date of Birth
                </label>
                <Field id="dob" placeholder="" type="date" value={form.dob} onChange={set('dob')} required />
              </div>
              <div style={styles.ageCard}>
                <p style={styles.fieldLabel}>Calculated Age</p>
                <p style={styles.ageValue}>{customerAge !== '' ? `${customerAge} years` : '--'}</p>
              </div>
            </div>
          </section>

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Contacts</p>
            <div style={styles.grid} className="creditline-form-grid creditline-grid-3">
              <Field placeholder="Phone (e.g. 265892092762)" value={form.phone} onChange={set('phone')} required />
              <Field placeholder="Secondary phone" value={form.phone2} onChange={set('phone2')} />
              <Field placeholder="Email" type="email" value={form.email} onChange={set('email')} />
            </div>
          </section>

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Next of Kin</p>
            <div style={styles.grid} className="creditline-form-grid creditline-grid-3">
              <Field placeholder="Next of Kin" value={form.nokName} onChange={set('nokName')} required />
              <Field placeholder="Next of Kin Phone" value={form.nokPhone} onChange={set('nokPhone')} required />
              <Select
                placeholder="Relationship to Next of Kin"
                options={['Parent', 'Spouse', 'Sibling', 'Child', 'Friend', 'Other']}
                value={form.nokRelationship}
                onChange={set('nokRelationship')}
              />
            </div>
          </section>

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Residence</p>
            <div style={styles.grid} className="creditline-form-grid creditline-grid-3">
              <div style={{ ...styles.fieldGroup, gridColumn: '1 / -1' }}>
                <label htmlFor="maps-url" style={styles.fieldLabel}>
                  Google Maps Link (Dropped Pin)
                </label>
                <Field
                  id="maps-url"
                  placeholder="Paste Google Maps link after choosing a pin"
                  value={form.mapsUrl}
                  onChange={handleMapsUrlChange}
                />
              </div>
              <div style={styles.locationActions} className="creditline-location-actions">
                <Btn label="Open Google Maps Picker" onClick={openGoogleMapsPicker} />
                <Btn label={isLocating ? 'Locating...' : 'Use Current Location'} onClick={useCurrentLocation} />
              </div>
              <Field placeholder="Latitude" value={form.latitude} onChange={set('latitude')} required />
              <Field placeholder="Longitude" value={form.longitude} onChange={set('longitude')} required />
              <Select placeholder="Country" options={['Malawi', 'Zambia', 'Zimbabwe', 'Tanzania', 'Mozambique']} value={form.country} onChange={set('country')} />
              <Field placeholder="City" value={form.city} onChange={set('city')} required />
              <Field placeholder="District" value={form.district} onChange={set('district')} required />
              <Select placeholder="Residential Status" options={['Owner', 'Renting', 'With Family', 'Other']} value={form.residentialStatus} onChange={set('residentialStatus')} />
              <Select placeholder="Residency Type" options={['Permanent', 'Temporary', 'Expatriate']} value={form.residencyType} onChange={set('residencyType')} />
            </div>
            {locationError ? <p style={styles.statusText}>{locationError}</p> : null}
            {form.latitude && form.longitude ? (
              <div style={styles.fieldGroup}>
                <p style={styles.fieldLabel}>Map Preview</p>
                <iframe
                  title="Location preview map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${form.latitude},${form.longitude}&z=15&output=embed`}
                  style={styles.previewMap}
                />
              </div>
            ) : null}
          </section>

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Identity</p>
            <div style={styles.grid} className="creditline-form-grid creditline-grid-2">
              <Select placeholder="ID type" options={['National ID', 'Passport', "Driver's Licence", "Voter's Card"]} value={form.idType} onChange={set('idType')} />
              <Field placeholder="ID number" value={form.idNumber} onChange={set('idNumber')} required />
              <Field placeholder="Issue date (yyyy-MM-dd)" type="date" value={form.idIssue} onChange={set('idIssue')} />
              <Field placeholder="Expiry date (yyyy-MM-dd)" type="date" value={form.idExpiry} onChange={set('idExpiry')} />
            </div>
            <div style={styles.grid} className="creditline-form-grid creditline-grid-2">
              <Btn label="Capture Customer Photo" onClick={openCustomerCamera} />
              <Btn label="Capture ID Document" onClick={() => window.alert('Camera would open here')} />
            </div>
            <input
              ref={customerPhotoInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: 'none' }}
              onChange={(event) => {
                const file = event.target.files?.[0] || null
                setCustomerPhoto(file ? file.name : null)
              }}
            />
            <p style={styles.statusText}>{customerPhoto ? `Customer photo selected: ${customerPhoto}` : 'No customer photo captured yet'}</p>
          </section>

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Other</p>
            <div style={styles.grid} className="creditline-form-grid creditline-grid-2">
              <Select placeholder="Marital status" options={['Single', 'Married', 'Divorced', 'Widowed']} value={form.maritalStatus} onChange={set('maritalStatus')} />
              <Select placeholder="Employee status" options={['Active', 'Inactive', 'Retired', 'Contract']} value={form.employeeStatus} onChange={set('employeeStatus')} />
            </div>
          </section>

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Employment</p>
            <div style={styles.tabRow} className="creditline-tabs">
              <button
                type="button"
                style={{ ...styles.tab, ...(employmentTab === 'employed' ? styles.tabActive : styles.tabInactive) }}
                onClick={() => setEmploymentTab('employed')}
              >
                Employed
              </button>
              <button
                type="button"
                style={{ ...styles.tab, ...(employmentTab === 'business' ? styles.tabActive : styles.tabInactive) }}
                onClick={() => setEmploymentTab('business')}
              >
                Business
              </button>
            </div>

            {employmentTab === 'employed' ? (
              <div style={styles.grid} className="creditline-form-grid creditline-grid-3">
                <Field placeholder="Employer Name" value={form.employerName} onChange={set('employerName')} />
                <Field placeholder="Date of Employment (yyyy-MM-dd)" type="date" value={form.employmentDate} onChange={set('employmentDate')} />
                <Select
                  placeholder="Employment Category"
                  options={['Government', 'Private', 'NGO', 'Parastatal', 'Other']}
                  value={form.employmentCategory}
                  onChange={set('employmentCategory')}
                />
                <Field placeholder="Employee Number" value={form.employeeNumber} onChange={set('employeeNumber')} />
                <Field placeholder="Position" value={form.position} onChange={set('position')} />
                <Select
                  placeholder="Salary range"
                  options={['< MWK 100,000', 'MWK 100k-300k', 'MWK 300k-600k', 'MWK 600k-1M', '> MWK 1M']}
                  value={form.salaryRange}
                  onChange={set('salaryRange')}
                />
                <Field placeholder="Colleague name (referee)" value={form.colleagueName} onChange={set('colleagueName')} />
                <Field placeholder="Colleague contact" value={form.colleagueContact} onChange={set('colleagueContact')} />
              </div>
            ) : (
              <div style={styles.grid} className="creditline-form-grid creditline-grid-2">
                <Field placeholder="Business name" value={form.businessName} onChange={set('businessName')} />
                <Field placeholder="Business Start Date (yyyy-MM-dd)" type="date" value={form.businessStartDate} onChange={set('businessStartDate')} />
                <Field placeholder="Nature of business" value={form.businessNature} onChange={set('businessNature')} />
                <Select
                  placeholder="Monthly turnover range"
                  options={['< MWK 500,000', 'MWK 500k-1M', 'MWK 1M-5M', 'MWK 5M-10M', '> MWK 10M']}
                  value={form.turnoverRange}
                  onChange={set('turnoverRange')}
                />
                <Field placeholder="Business address" value={form.businessAddress} onChange={set('businessAddress')} />
              </div>
            )}

            <p style={{ ...styles.sectionTitle, marginTop: '8px' }}>Income Proof (Payslip / Bank statement)</p>
            <div style={styles.grid} className="creditline-form-grid creditline-grid-2">
              <Btn label="Take Picture" onClick={() => window.alert('Camera would open here')} />
              <Btn label="Upload File (PDF/Image)" onClick={() => fileInputRef.current?.click()} />
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,image/*"
              style={{ display: 'none' }}
              onChange={(event) => setIncomeFile(event.target.files?.[0]?.name || null)}
            />
            <p style={styles.statusText}>{incomeFile ? `Attached: ${incomeFile}` : 'No file attached'}</p>
          </section>

          <section style={styles.section} className="creditline-section">
            <p style={styles.sectionTitle}>Signature</p>
            <div style={styles.signatureBox}>
              <SignatureCanvas canvasRef={canvasRef} />
            </div>
            <Btn label="Clear Signature" onClick={clearSignature} />
          </section>

          <button
            type="submit"
            style={styles.submitBtn}
            onMouseEnter={(event) => {
              event.currentTarget.style.background = PRIMARY_DARK
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.background = PRIMARY
            }}
          >
            {editingSource ? `Update Customer (${editingSource})` : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  )
}
