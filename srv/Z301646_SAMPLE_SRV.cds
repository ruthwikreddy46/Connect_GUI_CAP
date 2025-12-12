using Z301646_SAMPLE_SRV from './external/Z301646_SAMPLE_SRV.cds';

service Z301646_SAMPLE_SRVSampleService {
    @readonly
    entity ZVBRKSet as
        projection on Z301646_SAMPLE_SRV.ZVBRKSet {
                Mandt,
            key Vbeln,
                Fkart,
                Fktyp,
                Vbtyp,
                Waerk,
                Vkorg,
                Vtweg
        };

    @readonly
    entity ZVBRPSet as
        projection on Z301646_SAMPLE_SRV.ZVBRPSet {
                Mandt,
            key Vbeln,
            key Posnr,
                Fkimg,
                Vrkme,
                Meins,
                Smeng,
                Vgbel
        };
}
