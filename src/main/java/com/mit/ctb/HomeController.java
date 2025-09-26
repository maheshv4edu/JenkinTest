package com.mit.ctb;



import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

@Controller
@RequestMapping("/mit/ctb")
public class HomeController {
	
	private static Logger logger = LogManager.getLogger(HomeController.class);
	

			
	@GetMapping("/home")
	public ModelAndView navigateToHome() {
		logger.info("Entered in to navigateToHome");
		
		ModelAndView modelAndView = new ModelAndView("index");
		modelAndView.addObject("command",new LoginVO());
		return modelAndView;
	}
	
}
