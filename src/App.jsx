
import './App.css'
import { useState } from 'react'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState(null)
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

  function handleGreeting() {
    setGreeting(`Hello, ${name}!`);
    console.log("Hello, " + name + "!");
    
    
  }

  function showDetails() {
    setDetails({ name, email, phone, address, accountType });
    console.log("Name: " + name);
    console.log("Email: " + email);
    console.log("Phone: " + phone);
    console.log("Address: " + address);
    console.log("Account Type: " + accountType);
  }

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
    else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password) || password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.";}
   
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

    // Only runs if all validations pass


    showDetails();
  }

  function checkPasswordStrength(password) {
    let score = 0;

    if(password.length === 0) {
      return '';
    }

    if(password.toLowerCase() === name.trim().toLowerCase()) {
      return 'Weak';
    }

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {
      case 4:
      case 5:
        return 'Strong';
      case 2:
      case 3:
        return 'Medium';
      default:
        return 'Weak';
    }
  
}
  return (
    
  <div className="signup-page">
    <div className="signup-layout">

      <section className="signup-intro">
        <h1>Welcome to AGRO YATRA!</h1>
        <p>Agro-yatra is a platform that lets you find agro tourism spots near you.</p>
        <h2>Explore Rural India</h2>
      </section>

      <section className="signup-card">
        <p className="eyebrow">Your farm journey starts here</p>
        <h2>Create your account</h2>
        <p> join agro yatra and discover expeiences beyond the city!</p>
    <form onSubmit={handleSubmit}>

      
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
    
    <div className="account-type-group">
    <label className="account-option">
    <input
    id = "accountTypeCustomer"
    type = "radio"
    name = "accountType"
    value = "Customer"
    checked = {accountType === "Customer"}
    onChange={(e) => {setAccountType(e.target.value);
      setErrors(prev => ({ ...prev, accountType: '' }))}
    }

    />
    <span>I'm a Customer</span>
  </label>

     <label className="account-option">
    <input
    id = "accountTypeFarmPartner"
    type = "radio"
    name = "accountType"
    value = "Farm Partner"
    checked = {accountType === "Farm Partner"}
    onChange={(e) => {setAccountType(e.target.value);
      setErrors(prev => ({ ...prev, accountType: '' }))}
    } />
    <span>I'm a Farm Partner</span>
  </label>
    </div>

    {errors.accountType && <p style={{ color: 'red' }}>{errors.accountType}</p>}

    <button type="submit">Submit</button>
    </form>

    
  
      
      
      
      {greeting && <p>{greeting}</p>
      }

      
      
      
      {details && (
        <div>
          <p>Name: {details.name}</p>
          <p>Email: {details.email}</p>
          <p>Phone: {details.phone}</p>
          <p>Address: {details.address}</p>
          <p>Account Type: {details.accountType}</p>
        </div>
      )}
      </section>

    </div>
  </div>

   
  )

}
export default App
