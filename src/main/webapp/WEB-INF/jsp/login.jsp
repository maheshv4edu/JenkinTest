<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="description" content="" />
        <meta name="author" content="" />
        <title>Corporate Transaction Banking</title>
        <link rel="icon" type="image/x-icon" href="/images/ctblogo1_rounded.png" style="width:32px,height:32px" class="d-inline-block align-top rounded-circle ms-5">
        <link href="/css/styles.css" rel="stylesheet" />
        <script src="/js/all.js" crossorigin="anonymous"></script>
        <link href="/bootstrap-5.3.7-dist/css/bootstrap.min.css" rel="stylesheet" id="bootstrap-css">
        <script src="/bootstrap-5.3.7-dist/js/bootstrap.bundle.min.js" crossorigin="anonymous"></script>
        <script src="/js/scripts.js"></script>
        <script type="text/javascript" src="/js/jquery-3.7.0.js"></script>
        <script type="text/javascript" src="/js/customer.js"></script>
        <script type="text/javascript" src="/bootstrap-5.3.7-dist/js/bootstrap.min.js"></script> 
    </head>
    <body class="bg-primary">
    <div id="layoutAuthentication_header"></div>
        <div id="layoutAuthentication">
            <div id="layoutAuthentication_content">
                <main>
                    <div class="container">
                        <div class="row justify-content-center">
                            <div class="col-lg-5">
                                <div class="card shadow-lg border-0 rounded-lg mt-5">
                                    <div class="card-header"><h3 class="text-center font-weight-light my-4">Login</h3></div>
                                    <div class="card-body">
                                        <form:form method="post" action="${contextpath}/mit/ctb/login" id="loginform" class="form-horizontal" modelAttribute="loginVO" >
						                     <div class="form-floating mb-3 d-flex justify-content-center">
						                      <img class="profile-img" src="/images/login.png"
                  									  alt="">
						                     </div>
						                     <div class="form-floating mb-3">
						                     	<input type="text" id="customerId" name="customerId" class="form-control" value="${loginVO.getCustomerId()}" placeholder="Pleae enter">
						                     	<label for="customerId">Customer ID</label>
						                     	<form:errors path="customerId" class="text-danger" />
						                     </div>
						                     <div class="form-floating mb-3">
						                    	 <input type="password" id="password" name="password" class="form-control" placeholder="Pleae enter">
						                     	<label for="password" >Password</label>
						                     	<form:errors path="password" class="text-danger" />
						                     </div>
						                      <div class="form-check mb-3">
                                                <input class="form-check-input" id="inputRememberPassword" type="checkbox" value="" />
                                                <label class="form-check-label" for="inputRememberPassword">Remember Password</label>
                                            </div>
						                     <div style="margin-top:10px" class="form-group">
						                        <!-- Button -->
						                        <div class="d-flex align-items-center justify-content-between mt-4 mb-0">
						                       	   <a class="small" href="password.html">Forgot Password?</a>
						                           <button type="submit" id="submit_customer" class="btn btn-primary btn-block"> Login</button>
						                        </div>
						                     </div>
						                 </form:form>
                                    </div>
                                    <div class="card-footer text-center py-3">
                                        <div class="small"><a href="register.html">Need an account? Sign up!</a></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <div id="layoutAuthentication_footer">
                <footer class="py-4 bg-light mt-auto">
                    <div class="container-fluid px-4">
                        <div class="d-flex align-items-center justify-content-between small">
                            <div class="text-muted">Copyright &copy; Your Website 2023</div>
                            <div>
                                <a href="#">Privacy Policy</a>
                                &middot;
                                <a href="#">Terms &amp; Conditions</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    </body>
</html>





