function CampoForm({ label, type = 'text', placeholder, value, onChange }) {
    return (
        <div className="campo-item">
            <label>{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required
            />
        </div>
    )
}

export default CampoForm