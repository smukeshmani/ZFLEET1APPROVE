var string = "";
var task   = "";
var approval_lvl = "";
sap.ui.define(
	[
	"sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/BindingMode",
    "sap/ui/core/message/Message",
    "sap/ui/core/MessageType",
    "sap/ui/core/ValueState",
    "sap/m/MessageToast",
    "sap/ui/core/library"
   ], 

function (Controller,JSONModel, BindingMode, Message, MessageType , ValueState , MessageToast, library ) {
	"use strict";
	return Controller.extend("ZFLEET_APPROVAL.ZFLEET_APPROVAL.controller.View1", {
		
		onInit: function () {
		            var oMessageManager,oView;
		            oView = this.getView();
		            oMessageManager = sap.ui.getCore().getMessageManager();
		            oView.setModel(oMessageManager.getMessageModel(), "message");
		            var oData = {
		            	         ApprovalLvl:"",
		            	         VehicleTypeText:"",
		            	         VehicleTypeVisible:true,
		            	         InstallmentText:"",
		            	         MonthlyRentVisible:false,
		            	         ApproveRequestVisible:false,
		            	         RejectRequestVisible:false,
		            	         Comments:""
		                        };
		            this.oLocalModel =  new sap.ui.model.json.JSONModel(oData);
		            oView.setModel(this.oLocalModel,"localModel");
		            
		            var oDataResponse = {
		            	                Response :[],
		            	                Text:"",
		            	                Type:"Success",
		            	                Visible:false
		                                };
		            this.oLocalModel2 = new sap.ui.model.json.JSONModel(oDataResponse);
		            oView.setModel(this.oLocalModel2,"localModel2");     
		            
		              var approvalCheck = {
		              	                  ApprovalChecksVisible:false,
		            	                  ExistingFleetVisible:false,
		            	                  AllocateUnitVisbile:false,
		            	                  TammUpdatedVisbile:false,
		            	                  CCUpdatedVisible:false,
		            	                  PayrollUpdated:false
		                                };
		            this.oLocalModel3 = new sap.ui.model.json.JSONModel(approvalCheck);
		            oView.setModel(this.oLocalModel3,"localModel3");     
		            
			var url = window.location.href;
			//var pieces = complete_url.split("?");
			var pieces = url.split("?");
			var length = pieces.length;
			length = length - 1;
			var param1 = pieces[length].split("&");
			var param2 = param1[0].split("=");
			string = param2[1]; 
			var RequestId = string;//.substr(0, 10);
			
			
		    param2 = param1[1].split("=");
			string = param2[1]; 
			var Workitemid = string;//.substr(0, 12);
			
			param2 = param1[2].split("=");
			string = param2[1]; 
			var Task_id  = string;//.substr(0, 12);
		 
		    //Get the Approval Level and Task ID from the backend 
             var sPath = "/WorkitemSet('" +Workitemid+ "')";
		     var oModel = oView.getModel();
		     var that = this;

		     oModel.read(sPath,
		                        {
			                  	 success: function(oData2, response2){
			                 	 that.getView().getModel("localModel").setProperty("/ApprovalLvl", oData2.ApprovalLvl);
			                 	 approval_lvl = that.getView().getModel("localModel").getProperty("/ApprovalLvl");
			                                                        	},
			                     error: function () {
			                		               }
                               	});
		            
		            task = Task_id;
		            sPath = "/FleetRequestHeaderSet('" +RequestId+ "')";
		            oModel = oView.getModel();
		            that = this;

		            oModel.read(sPath,
		                        {
                                urlParameters: {
                               "$expand": "RequestHeaderToItemNav"
                                               },
			                 	success: function(oData1, response1){
				                       	    var oModel3 = new sap.ui.model.json.JSONModel(oData1);
					                        var osf = that.getView().byId("IdEmpDetail");
					                        osf.setModel(oModel3);
					                        that.getView().getModel("localModel").setProperty("/VehicleTypeText",oModel3.oData.RequestHeaderToItemNav.results[0].VehicleTypeText);
					                        that.getView().getModel("localModel").setProperty("/InstallmentText",oModel3.oData.RequestHeaderToItemNav.results[0].InstallmentText);
					                        
					                        that.getView().getModel("localModel").setProperty("/VehicleTypeVisible",true);
                                            that.getView().getModel("localModel").setProperty("/MonthlyRentVisible",true);
                                            
                                            //that.getView().getModel("localModel").setProperty("/RejectRequestVisible",true);
                                            if( approval_lvl === "FSV" || approval_lvl === "FLT" || approval_lvl === "FIN" || approval_lvl === "PRF" || approval_lvl === "HDF" )
                                            {
                                            	
                                                if( approval_lvl === "FSV" )
                                                {
                                                	that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",true);
                                                    that.getView().getModel("localModel3").setProperty("/ApprovalChecksVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/ExistingFleetVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/AllocateUnitVisbile",true);
                                                	that.getView().getModel("localModel3").setProperty("/TammUpdatedVisbile",true);
                                                }
                                                
                                                 if( approval_lvl === "FLT" )
                                                {
                                                	that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",false);
                                                    that.getView().getModel("localModel3").setProperty("/ApprovalChecksVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/ExistingFleetVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/AllocateUnitVisbile",true);
                                                	that.getView().getModel("localModel3").setProperty("/TammUpdatedVisbile",true);
                                                	that.getView().byId("idfleetcheck1").setSelected(true);
                     	 	                        that.getView().byId("idfleetcheck12").setSelected(true);
                     	 	                        that.getView().byId("idfleetcheck13").setSelected(true);
                                                	that.getView().byId("idfleetcheck1").setEnabled(false);
                     	 	                        that.getView().byId("idfleetcheck12").setEnabled(false);
                     	 	                        that.getView().byId("idfleetcheck13").setEnabled(false);
                     	 	                        
                     	 	                        
                                                }
                                                
                                                if( approval_lvl === "FIN" )
                                                {
                                                	that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",true);
                                                    that.getView().getModel("localModel3").setProperty("/ApprovalChecksVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/CCUpdatedVisible",true);
                                                }
                                                if( approval_lvl === "PRF" )
                                                {
                                                	that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",true);
                                                    that.getView().getModel("localModel3").setProperty("/ApprovalChecksVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/PayrollUpdated",true);	
                                                }
                                                 if( approval_lvl === "HDF" )
                                                {
                                                	
                                                	that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",false);
                                                    that.getView().getModel("localModel3").setProperty("/ApprovalChecksVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/ExistingFleetVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/AllocateUnitVisbile",true);
                                                	that.getView().getModel("localModel3").setProperty("/TammUpdatedVisbile",true);
                                                	that.getView().getModel("localModel3").setProperty("/CCUpdatedVisible",true);
                                                	that.getView().getModel("localModel3").setProperty("/PayrollUpdated",true);	
                                                	that.getView().byId("idfleetcheck1").setSelected(true);
                     	 	                        that.getView().byId("idfleetcheck12").setSelected(true);
                     	 	                        that.getView().byId("idfleetcheck13").setSelected(true);
                     	 	                        that.getView().byId("idfincheck11").setSelected(true);
                     	 	                        that.getView().byId("idpayrollcheck11").setSelected(true);
                                                	that.getView().byId("idfleetcheck1").setEnabled(false);
                     	 	                        that.getView().byId("idfleetcheck12").setEnabled(false);
                     	 	                        that.getView().byId("idfleetcheck13").setEnabled(false);
                     	 	                        that.getView().byId("idfincheck11").setEnabled(false);
                     	 	                        that.getView().byId("idpayrollcheck11").setEnabled(false);
   
                                                }
                                                
                                            }
                                            else
                                            {
                                            	that.getView().getModel("localModel3").setProperty("/ApprovalChecksVisible",false);
                                            	that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",false);
                                            	
                                            }
			                 	},
						   		error: function () {
						   			        that.getView().getModel("localModel").setProperty("/VehicleTypeVisible",false);
                                            that.getView().getModel("localModel").setProperty("/MonthlyRentVisible",false);
                                            that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",false);
                                            that.getView().getModel("localModel").setProperty("/RejectRequestVisible",false);
								     	    sap.m.MessageToast.show("No Data retreived");
							                      	}

                               	});
                     },
                     
                     onApprove  : function () {
                     	
                     	
                     	 var chk1;
                     	 var chk2;
                     	 var chk3;
                     	 var chk4;
                     	 var chk5;
                     	 
                     	 //Validaion before approval .
                     	 if( approval_lvl === "FSV" )
                     	 {
                     	 	    chk1 =  this.getView().byId("idfleetcheck1").getSelected();
                     	 	    chk2 =  this.getView().byId("idfleetcheck12").getSelected();
                     	 	    chk3 =  this.getView().byId("idfleetcheck13").getSelected();
                     	 	
                     	 	if( chk1 === false || chk2 === false || chk3 === false )
                     	 	{
                     	 	  sap.m.MessageToast.show("Please check all the madatory activities before Save.");
							  return;	
                     	 	}
                     	 	else
                     	 	{
                     	 		chk1 = "X";
                     	 		chk2 = "X";
                     	 		chk3 = "X";
                     	 	 }
                     	 	
                     	  }
                     	 
                     	  if( approval_lvl === "FIN" )
                     	  {
                     	 	 chk4 =  this.getView().byId("idfincheck11").getSelected();
                     	 	
                     	 	if( chk4 === false )
                     	 	{
                     	 	  sap.m.MessageToast.show("Please check all the madatory activities before Save.");
							  return;	
                     	 	}
                     	 	else
                     	 	{
                     	 	 chk4 = "X";	
                     	 	}
                     	 	
                     	 }
                     	 
                     	   if( approval_lvl === "PRF" )
                     	 {
                     	 	chk5 =  this.getView().byId("idpayrollcheck11").getSelected();
                     	 	if( chk5 === false )
                     	 	{
                     	 	  sap.m.MessageToast.show("Please check all the madatory activities before Save.");
							  return;	
                     	 	}
                     	 	else
                     	 	{
                     	 		chk5 = "X";
                     	 	}
                     	 	
                     	 }
                     	 
                     	 var comments = this.getView().getModel("localModel").getProperty("/Comments");
                     	 var request_id = this.getView().byId("idRequestId").getText();
                     	 var approve_request = {
                     	 	                    RequestId   : request_id,
                     	 	                    ApprovalLvl : approval_lvl,
                     	 	                    Comments    : comments,
                     	 	                    TaskId      : task,
                     	 	                    UnitAllocated : chk2,
                     	 	                    FleetExists   : chk1,
                     	 	                    TammUpdated   : chk3,
                     	 	                    CcUpdated     : chk4,
                     	 	                    PayrollUpdated : chk5
                     	                        };
                     	                        
                     	                        
                     	    var oModel = this.getView().getModel();
		                	var that   = this;                      
                     	    oModel.create("/ApproveSet", approve_request,{
                     	                                            success: function(oData , response){
                     	    	                                              sap.m.MessageToast.show("Service Vehicle Request Has Been Saved Successfully");
                     	    	                                              that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",false);
                                                                              that.getView().getModel("localModel").setProperty("/RejectRequestVisible",false);
                     	                                                                               },  
                     	                                             error: function(oError) {
													                            sap.m.MessageToast.show("Error while submitting request.");
										                                        return;
												                                            } 
                     	    	
                     	    });                                   
                     	
                     }                              	
		           /*  onReject  : function () {
		             	
		             	 var chk1 =  this.getView().byId("idfleetcheck1").getSelected();
		             	 if( chk1 === true)
		             	 {
		             	 	chk1 = "X";
		             	 }
		             	 else
		             	 {
		             	   chk1 = "";	
		             	 }
		             	 
                     	 var chk2 =  this.getView().byId("idfleetcheck12").getSelected();
                     	 if( chk2 === true)
		             	 {
		             	 	chk2 = "X";
		             	 }
		             	 else
		             	 {
		             	 	chk2 = "";
		             	 }
		             	 
		             	 
                     	 var chk3 =  this.getView().byId("idfleetcheck13").getSelected();
                     	 if( chk3 === true)
		             	 {
		             	 	chk3 = "X";
		             	 }
		             	 else
		             	 {
		             	 	chk3 = "";
		             	 }
		             	 
                     	 var chk4 =  this.getView().byId("idfincheck11").getSelected();
                     	 if( chk4 === true)
		             	 {
		             	 	chk4 = "X";
		             	 }
		             	 else
		             	 {
		             	 	chk4 = "";
		             	 }
		             	 
                     	 var chk5 =  this.getView().byId("idpayrollcheck11").getSelected();
                     	 if( chk5 === true)
		             	 {
		             	 	chk5 = "X";
		             	 }
		             	 else
		             	 {
		             	 	chk5 = "";
		             	 }
                     	 
		                 var comments = this.getView().getModel("localModel").getProperty("Comments");
                     	 var request_id = this.getView().byId("idRequestId").getText();
                     	 var reject_request = {
                     	 	                    RequestId   : request_id,
                     	 	                    ApprovalLvl : approval_lvl,
                     	 	                    Comments    : comments,
                     	 	                    TaskId      : task,
                     	 	                    UnitAllocated : chk2,
                     	 	                    FleetExists   : chk1,
                     	 	                    TammUpdated   : chk3,
                     	 	                    CcUpdated     : chk4,
                     	 	                    PayrollUpdated : chk5
                     	                        };
                     	                        
                     	    var oModel = this.getView().getModel();
		                	var that   = this;                      
                     	    oModel.create("/RejectSet", reject_request,{
                     	                                            success: function(oData , response){
                     	    	                                                     sap.m.MessageToast.show("Service Vehicle Request Has Been Rejected Successfully");
                     	    	                                                      that.getView().getModel("localModel").setProperty("/ApproveRequestVisible",false);
                                                                                      that.getView().getModel("localModel").setProperty("/RejectRequestVisible",false);
                     	                                                                               },  
                     	                                             error: function(oError) {
													                            sap.m.MessageToast.show("Error while submitting request.");
										                                        return;
												                                            } 
                     	    	
                     	    });                                   
                     	
                     	
                     }      */
	});   
});	