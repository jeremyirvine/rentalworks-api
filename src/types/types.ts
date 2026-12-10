import * as _basic from "./basic_types"

export type BasicTransfer = _basic.BasicTransfer;
export type BasicOrder = _basic.BasicOrder;
export type BasicOrderItem = _basic.BasicOrderItem;
export type BasicItem = _basic.BasicItem;
export type BasicQuote = _basic.BasicQuote;
export type BasicQuoteItem = _basic.BasicQuoteItem;

export type RWResponse = {
	Rows: Record<string, string>
}

export type ActivityDateAndTime = {
	OrderId: string,
	OrderTypeId: string,
	OrderTypeDateTypeId: string,
	IsSystemType: boolean,
	ActivityTypeId: string,
	ActivityType: string,
	Activity: string,
	ActivityDisplay: string,
	Description: string,
	DescriptionDisplay: string,
	DescriptionDisplayTitleCase: string,
	IsEnabled: boolean,
	Date: string,
	Time: string,
	DateAndTime: string,
	DayOfWeek: string,
	ActualDate: string,
	ActualTime: string,
	ActualDayOfWeek: string,
	IsRequired: boolean,
	IsProductionActivity: boolean,
	IsMilestone: boolean,
	OrderBy: number,
	AuditNote: string,
	RecordTitle: string,
	UrlIdentifier: any,
	_Custom: any[],
	_DefaultFieldAttributes: any[],
	_Original: any,
	_Translation: any[],
	_HasImport: boolean,
	_HasDocuments: boolean,
	CreatedByUserId: any,
	CreatedByUserName: any,
	CreatedDateTime: any,
	ModifiedByUserId: any,
	ModifiedByUserName: any,
	ModifiedDateTime: any,
}


export type RWWarehouse = {
    WarehouseId: string,
    Warehouse: string,
    WarehouseCode: string,
    Attention: string,
    Address1: string,
    Address2: string,
    City: string,
    State: string,
    ZipCode: string,
    CountryId: string,
    Country: string,
    CountryCodeIsoAlpha2: string,
    CountryCodePhone: number,
    Phone: string,
    Fax: string,
    CurrencyId: string,
    CurrencyCode: string,
    Currency: string,
    AutoUpdateUnitValueOnReceivingHigherCostItem: boolean,
    MarkupReplacementCost: boolean,
    ReplacementCostMarkupPercent: number,
    SalesRestockPercent: number,
    StagingCompleteComponents: string,
    AllowNegativeInventory: boolean,
    PromptForCheckOutExceptions: boolean,
    PromptForCheckInExceptions: boolean,
    ExchangedItemsRepairByDefault: boolean,
    RentalBarCodeRangeId: string,
    RentalBarCodeRange: string,
    SalesBarCodeRangeId: string,
    SalesBarCodeRange: string,
    RentalFixedAssetBarCodeRangeId: string,
    RentalFixedAssetBarCodeRange: string,
    Inactive: boolean,
    _HasImport: boolean,
    _HasDocuments: boolean,
}

export type RWVenue = {
    VenueId: string,
    Venue: string,
    VenueCode: string,
    OfficeLocationId: string,
    OfficeLocation: string,
    AddressId: string,
    Address1: string,
    Address2: string,
    City: string,
    State: string,
    ZipCode: string,
    CountryId: string,
    Country: string,
    CountryCodeIsoAlpha2: string,
    CountryCodePhone: number,
    Phone: string,
    WebAddress: string,
    Notes: string,
    TaxOptionId: string,
    TaxOption: string,
    Tax1Name: string,
    Tax2Name: string,
    RentalTaxAlias: string,
    SalesTaxAlias: string,
    LaborTaxAlias: string,
    RentalTaxRate1: number,
    SalesTaxRate1: number,
    LaborTaxRate1: number,
    RentalTaxRate2: number,
    SalesTaxRate2: number,
    LaborTaxRate2: number,
    MiscTaxRate1: number,
    MiscTaxRate2: number,
    PrimaryContactId: string,
    PrimaryCompanyContactId: string,
    PrimaryContact: string,
    LastOrderId: string,
    LastOrderNumber: string,
    LastOrderDescription: string,
    LastOrderDate: string,
    Inactive: boolean,
    AuditNote: string,
    RecordTitle: string,
    UrlIdentifier: { Venue: string },
    _Custom: any[],
    _DefaultFieldAttributes: any[],
    _Translation: any[],
    _HasImport: boolean,
    _HasDocuments: boolean,
    CreatedByUserId: string,
    CreatedByUserName: string,
    CreatedDateTime: string,
    ModifiedByUserId: string,
    ModifiedByUserName: string,
    ModifiedDateTime: string
}

export type RWHeaders = {
	Authorization: string;
	'x-request-with': string;
}

export type RWLoginResponse = {
		Success: boolean;
		Token: string;
}
