import { Mail, MapPin, Phone } from "lucide-react"




export const ContactSection =() =>{
    return(
        <section id="contact" className="py-24 px-4 bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Get In <span className="text-primary">Touch</span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                     Have a project in mind or want to collaborate? Feel free to reach out.
                     I'm always open to discussing new opportunities.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <div className="mx-auto justify-center">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <Mail className="h-6 w-6 text-primary" />{" "}
                            </div>
                            <div>
                            <a href="mailto:muhammadismail9255@gmail.com"
                            className="text-muted-foreground hover:text-primary transition-colors" target="_blank"
                            >
                            <h4 className="font-medium"> Email</h4>
                            <p>muhammadismail9255@gmail.com</p>
                            </a>
                            </div>
                        </div>
                    </div>    

                     <div className="mx-auto justify-center">
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <Phone className="h-6 w-6 text-primary" />{" "}
                            </div>
                            <div>
                            <a
                                href="https://wa.me/+8801857529085"
                                className="text-muted-foreground hover:text-primary transition-colors" target="_blank"
                             >
                             <h4 className="font-medium"> WhatsApp</h4>
                             
                             <p> +8801857529085</p> 
                            </a>
                            </div>
                        </div>
                    </div>  

                     <div className="mx-auto justify-center">
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <MapPin className="h-6 w-6 text-primary" />{" "}
                            </div>
                            <div>
                            <h4 className="font-medium"> Location</h4>
                            <p>Chattogram, Bangladesh</p>
                            </div>
                        </div>
                    </div>                  

                </div>

            </div>
        </section>
        
    )
}