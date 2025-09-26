package com.mit.ctb;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;


@JsonIgnoreProperties(ignoreUnknown = true)
public class LoginVO {
	
	private String customerId;
	
	private String password;
}
