
import { GithubIcon, InstagramIcon, LinkedinIcon } from "lucide-react";
import ME from "../photos/ME.jpg";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";

function Header(){
    return(
        

<div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 animate-gradient">
            <Card className=" w-90 bg-gray-300  ">
             <CardHeader>
                <div className="flex items-center justify-center">  

                <img
                className=" rounded-full object-cover w-40 h-40 "
                src={ME}
                alt="My Photo"
                
                />
                </div>
                
            <CardTitle className="text-center text-xl">Hritwik Pathak</CardTitle>
            <CardDescription className="text-center text-bold"> Developer</CardDescription>
            </CardHeader>
            <CardContent>
            <p className="text-sm  text-bold">Inern</p>
            <p className="text-sm text-bold">Working at CaptureAtrip</p>
            <p className="text-sm text-bold">💻 Aspiring Front-End Developer <br></br> 🎓 TechSaksham Intern (Microsoft) <br></br> 🛠️ HTML • CSS • JS • React</p>
            <p className="text-sm text-bold">Providing effective solutions for front-end challenges</p>
            <p className="text-sm text-bold">Lets learning and grow together</p>
            {/* <p className="text-sm">Catch me on</p> */}

            
            </CardContent>
            <CardFooter className="flex justify-center space-x-3 text-bold">
            <a className="p-2 rounded-full bg-gradient-to-trfrom-pink-500 via-yellow-400 to-blue-800 text-black hover:scale-105 transition-transform"
            href="https://www.linkedin.com/in/hritwik-pathak-81a10b259/"
            target="_blank"
            >
                <LinkedinIcon 
               size={28}></LinkedinIcon>

            </a>
            <a className="p-2 rounded-full bg-gradient-to-trfrom-pink-500 via-yellow-400 to-green-700 text-black hover:scale-105 transition-transform"
            href="https://github.com/hritwik4pathak"
            target="_blank">
                <GithubIcon
                size={28}></GithubIcon>

            </a>
            <a className="p-2 text-xl rounded-full  text-black hover:scale-105 transition-transform"
            href=""
            target="_blank">
                <InstagramIcon
                size={28}></InstagramIcon>
            </a>
            
            </CardFooter>
        </Card>
</div>    
    );
}
export default Header;
