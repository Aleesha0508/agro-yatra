
import './App.css'
import { useState } from 'react'
import Home from './Home'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [phone, setPhone] = useState('')
  const phonePattern = /^[6-9]\d{9}$/
  const [address, setAddress] = useState('')
  const [accountType, setAccountType] = useState('')
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSignedUp, setIsSignedUp] = useState(false);


  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};
    if (name.trim() === ''){
      newErrors.name = "Name is required";

      }
    
    
    if (email.trim() === ''){
      newErrors.email = "Email is required";

      }
    else if (email && !emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    //password validation
    if (password.trim() === '') {
      newErrors.password = "Password is required";
    }
    else {
  const passwordRules = validatePassword(password);
  const isPasswordValid = Object.values(passwordRules).every(Boolean);

  if (!isPasswordValid) {
    newErrors.password = "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.";
  }

  if (name.trim() && password.toLowerCase().includes(name.trim().toLowerCase())) {
    newErrors.password = "Password cannot contain your name.";
  }
}

      //confirm password validation
    if (confirmPassword.trim() === '') {
      newErrors.confirmPassword = "Please confirm your password";
    }
    else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if(phone.trim() === '') {
      newErrors.phone = "Phone number is required";
    }
    else if (!phonePattern.test(phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number starting with 6, 7, 8, or 9";
    }

    if(address.trim() === '') {
      newErrors.address = "Address is required";
    }

    if(accountType.trim() === '') {
      newErrors.accountType = "Please select an account type";
    }
    
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSignedUp(true);

    
  }

  
  function validatePassword(password) {
  return {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}
  
  function checkPasswordStrength(password) {
  

    if(password.length === 0) {
      return '';
    }

    if (name.trim() && password.toLowerCase().includes(name.trim().toLowerCase())) {
  return 'Weak';
}

    const rules = validatePassword(password);
    const score = Object.values(rules).filter(Boolean).length;

   if (score === 5) return 'Strong';
  if (score >= 3) return 'Medium';
  return 'Weak';
}

if(isSignedUp){
  return(
  <div className="success-page">
      <img
        src="/agro-yatra-logo.png"
        alt="Agro Yatra logo"
        className="success-logo"
      />

      <h1>Welcome to Agro Yatra!</h1>
      <p>Your countryside journey starts here.</p>

      <p>Thank you for joining us, {name}.</p>

      <button onClick={() => setIsSignedUp(false)}>
        Back to signup
      </button>
    </div>
  );
}
  return (
    
  <div className="signup-page">

    <div className="signup-overlay">

      <section className="signup-intro">
  
      <img 
      src = "/agro-yatra-logo-dark.png"
      alt="Agro Yatra logo" 
      className="intro-logo" />

        <h2>
  Escape the city.
  <span>Find your farm.</span>
</h2>
         <p>
          Farm stays, fresh food and slow days
          across rural India.
        </p>

      </section>

<section className="signup-card">
      
    <img 
    src = "/agro-yatra-logo.png"
    alt="Agro Yatra logo"
    className="signup-logo"
    />
    <h2>Create your account</h2>
    <p>Your next countryside trip starts here.</p>

    <form onSubmit={handleSubmit} noValidate>

      
      <div className="form-group">
      <label htmlFor="name">Name:</label>
      <input 
        id ="name"
        type="text" placeholder="Enter your name" value={name} 
        onChange={(e) => {
          setName(e.target.value);
          setErrors(prev=> ({ ...prev, name: '' }));
        }}
          
          />
        {errors.name && <p className="error-message">{errors.name}</p>}
        </div>


        <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input 
          id="email"
          type="email" placeholder="Enter your email" value={email} onChange={(e) => {
            setEmail(e.target.value);
            setErrors(prev=> ({ ...prev, email: '' }));
          }} />
          {errors.email && <p className="error-message">{errors.email}</p>}
          </div>

        <div className="form-group">
        <label htmlFor="password">Password:</label>
        <div className="password-input">
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password" 
          value={password} 
          onChange={(e) => {setPassword(e.target.value)
            setErrors(prev => ({ ...prev, password: '' }))
            setPasswordStrength(checkPasswordStrength(e.target.value))
          } }/>
          
          <button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button>
          </div>
        {errors.password && <p className="error-message">{errors.password}</p>}
        {passwordStrength && <p style={{ color: passwordStrength === 'Strong' ? 'green' : passwordStrength === 'Medium' ? 'orange' : 'red' }}>{passwordStrength}</p>}
        </div>

    <div className="form-group">
    
    <label htmlFor="confirmPassword">Confirm Password:</label>
    <div className="confirm-password-input">
    <input
    id="confirmPassword"  
    type={showConfirmPassword ? "text" : "password"}
    placeholder="Confirm your password" 
    value={confirmPassword} 
    onChange={(e) => {setConfirmPassword(e.target.value)
      setErrors(prev => ({ ...prev, confirmPassword: '' }))
      
    }}
    />
  
    
    
    <button 
    type="button" 
    onClick={() => setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? 'Hide' : 'Show'}
    </button>
    </div>
    {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}
    </div>
    
    <div className="form-group">
    <label htmlFor="phone">Phone:</label>
    <input 
      id="phone"
      type="tel" 
      placeholder="Enter your phone number" 
      value={phone} 
      onChange={(e) => {setPhone(e.target.value);
        setErrors(prev => ({ ...prev, phone: '' }))
    }} />
    {errors.phone && <p className="error-message">{errors.phone}</p>}
    </div>

    <div className="form-group">
    <label htmlFor="address">Address:</label>
    <input 
      id="address"
      type="text" 
      placeholder="Enter your address" 
      value={address} 
      onChange={(e) => {setAddress(e.target.value);
        setErrors(prev => ({ ...prev, address: '' }))
      }} />
     
    {errors.address && <p className="error-message">{errors.address}</p>}
    </div>
    
    <div className="account-type-selector">
    <label className={accountType === "Customer" ? "selected" : ""}>
      <input
    type = "radio"
    name = "accountType"
    value = "Customer"
    checked = {accountType === "Customer"}
    onChange={(e) => {setAccountType(e.target.value);
      setErrors(prev => ({ ...prev, accountType: '' }))}
    }

    />
   Customer

    </label>
  
    


    <label className={accountType === "Farm Partner" ? "selected" : ""}>
    <input
    type = "radio"
    name = "accountType"
    value = "Farm Partner"
    checked = {accountType === "Farm Partner"}
    onChange={(e) => {setAccountType(e.target.value);
      setErrors(prev => ({ ...prev, accountType: '' }))}
    } />
  Farm Partner
  </label>
    </div>

    {errors.accountType && <p style={{ color: 'red' }}>{errors.accountType}</p>}

    <button type="submit">Submit</button>
    </form>
  
</section>
    </div>
  </div>

  )

}
export default App
