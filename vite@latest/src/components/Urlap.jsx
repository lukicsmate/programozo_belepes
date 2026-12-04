import { useState } from "react"
const initialFormData = {
    userName: '',
    Password:'',
    Gender:'',
    Java:false,
    Cplus:false,
    CS:false,
    Fruit:'',
    comment:''
    
}
export default function Urlap() {
    const [formData, setFormData] = useState(initialFormData)
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    const handleReset = () => {
        setFormData(initialFormData)
    }
    return(
        <>
        <form onSubmit={handleSubmit} onReset={handleReset} action="#" method="post">
            <fieldset>
                <legend>Login</legend>
                <p>User Name*</p>
                <input type="text" name="userName" id="" value={formData.userName} onChange={handleChange}/>
                <p>Password*</p>
                <input type="password" name="Password" id="" value={formData.Password} onChange={handleChange} />
            </fieldset>
            <fieldset>
                <legend>Gender*</legend>
                <div>
                    <label><input type="radio" name="Gender" value="Male" checked={formData.Gender === "Male"} onChange={handleChange} />Male</label>
                    <label><input type="radio" name="Gender" value="Female" checked={formData.Gender === "Female"} onChange={handleChange} />Female</label>
                </div>
            </fieldset>
            <fieldset>
                <legend>Programming Skills</legend>
                <div>
                    <label><input type="checkbox" name="Java" id="" checked={formData.Java === true} onChange={handleChange}/>Java</label>
                    <label><input type="checkbox" name="Cplus" checked={formData.Cplus === true} onChange={handleChange}/>C++</label>
                    <label><input type="checkbox" name="CS" id="" checked={formData.CS === true} onChange={handleChange}/>C#</label>
                </div>
            </fieldset>
            <fieldset>
                <legend>Fruit</legend>
                <label>Choose A fruit:
                <select name="Fruit" id="" value={formData.Fruit} onChange={handleChange}>
                    <option value="Apple">Apple</option>
                    <option value="Banana">Banana</option>
                    <option value="Orange">Orange</option>
                </select>
                </label>
            </fieldset>
            <fieldset>
                <div>
                    <textarea name="comment" id="" value={formData.comment} onChange={handleChange} placeholder="Enter your comment here"></textarea>
                </div>
            </fieldset>
            <input type="submit" value="Submit" />
            <input type="reset" value="Reset" />
        </form>
        </>
    )
    
}