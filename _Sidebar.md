# [0.2.3](0.2.3)

[![GitHub version](https://badge.fury.io/gh/OSWS%2FOSWS-Templates.svg)](http://badge.fury.io/gh/OSWS%2FOSWS-Templates) [![npm version](https://badge.fury.io/js/osws-templates.svg)](http://badge.fury.io/js/osws-templates) [![Build Status](https://travis-ci.org/OSWS/OSWS-Templates.svg?branch=0.2.3)](https://travis-ci.org/OSWS/OSWS-Templates)

## Usage

* [Elements?](0.2.3-usage-elements)
* [Attributes?](0.2.3-usage-attributes)
* [Selector?](0.2.3-usage-selector)
* [Data?](0.2.3-usage-data)
* [Mixin?](0.2.3-usage-mixin)
* [Extend?](0.2.3-usage-extend)
* Context?

## Definitions

### Types

* [TData](0.2.3-types-TData)
* [TCallback](0.2.3-types-TCallback)
* [TSelector](0.2.3-types-TSelector)
* [TInjector](0.2.3-elements-Prototype#tinjector)

### Interfaces

* [IAttributes](0.2.3-interfaces-IAttributes)
* [IContext](0.2.3-interfaces-IContext)

### Map

* [Templates](0.2.3-Templates)
    * [.asSync](0.2.3-Templates#assync)
    * [.asAsync](0.2.3-Templates#asasync)
    * [.isSync](0.2.3-Templates#issync)
    * [.isAsync](0.2.3-Templates#isasync)
    * [.dataRender](0.2.3-Templates#datarender)
    * [.wrapMethod](0.2.3-Templates#wrapmethod)
    * [.mixin](0.2.3-Templates#mixin)
    * [.with](0.2.3-Templates#with)
    * [Prototype](0.2.3-elements-Prototype)
		* [._parent](0.2.3-elements-Prototype#parent)
		* [._arguments](0.2.3-elements-Prototype#_arguments)
		* [.returner](0.2.3-elements-Prototype#returner)
		* [.constructor](0.2.3-elements-Prototype#constructor)
		* [.extend](0.2.3-elements-Prototype#extend)
	* [Content](0.2.3-elements-Content) > [Prototype](0.2.3-elements-Prototype)
		* [._content](0.2.3-elements-Content#_content)
		* [.prepend](0.2.3-elements-Content#prepend)
		* [.content](0.2.3-elements-Content#content)
		* [.append](0.2.3-elements-Content#append)
		* [._context](0.2.3-elements-Content#_context)
		* [.render](0.2.3-elements-Content#render)
		* [._render](0.2.3-elements-Content#_render)
	* [content](0.2.3-content) > [Content](0.2.3-elements-Content)
	* [Tag](0.2.3-elements-Tag) > [Content](0.2.3-elements-Content)
		* [._name](0.2.3-elements-Tag#_name)
		* [.name](0.2.3-elements-Tag#name)
		* [._attributes](0.2.3-elements-Tag#_attributes)
		* [.attributes](0.2.3-elements-Tag#attributes)
		* [.renderAttributes](0.2.3-elements-Tag#renderattributes)
		* [.selector](0.2.3-elements-Tag#selector)
	* [Single](0.2.3-elements-Single) > [Tag](0.2.3-elements-Tag)
    	* [._quotesLeft](0.2.3-elements-Single#_quotesleft)
    	* [._quotesRight](0.2.3-elements-Single#_quotesright)
	* [singles](0.2.3-singles) > [Single](0.2.3-elements-Single)
	* [Double](0.2.3-elements-Double) > [Tag](0.2.3-elements-Tag)
    	* [._quotesOpenLeft](0.2.3-elements-Double#_quotesopenleft)
    	* [._quotesOpenRight](0.2.3-elements-Double#_quotesopenright)
    	* [._quotesCloseLeft](0.2.3-elements-Double#_quotescloseleft)
    	* [._quotesCloseRight](0.2.3-elements-Double#_quotescloseright)
	* [doubles](0.2.3-doubles) > [Double](0.2.3-elements-Double)
	* [Doctype](0.2.3-elements-Doctype) > [Tag](0.2.3-elements-Tag)
    	* [._name](0.2.3-elements-Doctype#_name)
    	* [._quotesLeft](0.2.3-elements-Doctype#_quotesleft)
    	* [._quotesRight](0.2.3-elements-Doctype#_quotesright)
	* [doctypes](0.2.3-doctypes) > [Doctype](0.2.3-elements-Doctype)