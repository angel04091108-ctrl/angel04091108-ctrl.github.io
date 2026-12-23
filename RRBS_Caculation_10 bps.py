#!/usr/bin/env python
# coding: utf-8

# In[1]:


#!/usr/bin/env python
# coding: utf-8

import os
import matplotlib
matplotlib.use('Agg')  # 設定無螢幕後端，避免在國網伺服器報錯
import matplotlib.pyplot as plt
from collections import Counter

def CCGG_positions(chrseq):
    word = 'CCGG'
    positions = []
    start = 0
    upper_chrseq = chrseq.upper()

    while True:
        pos = upper_chrseq.find(word, start)
        if pos == -1:
            break
        # find()找不到位置索引時，會回傳 -1
        # https://www.fooish.com/python/string/find.html
        positions.append(pos)
        start = pos + 1

    return positions

def readseq(filename):
    chrome = {}
    seq = []
    header = ''
    with open(filename, 'r', encoding='utf-8') as f1:
        for line in f1:
            line = line.rstrip()
            # string.rstrip([characters])，用來刪除字符串末尾的指定字符
            # characters 参數是可選的，用于指定要删除的字符集合
            # 如果不指定 characters，則默認刪除空格字符
            if not line:
                continue
            if line.startswith('>'):
                if header != '':
                    chrome[header] = ''.join(seq)
                header = line[1:].split()[0]
                seq = []
            else:
                seq.append(line)
        if header != '':
            chrome[header] = ''.join(seq)
        # https://blog.csdn.net/weixin_30512965/article/details/168490038
        # 1. 先判斷line是否空白，如果空白直接跳過
        # 2. 如果開頭是">"，先判斷header是否為空字串，如果不是空字串，代表上一條染色體的序列已經全部讀完
        # 3. 如果不是空行也不是'>'開頭，在seq list中加入這行，一直重複直到碰到下一條的'>'開頭
        # 4. 因為上一條已在header寫入這條chrome的名稱，所以當header不為空時，用''無連接的方式，把seq list連成一條長字串，放到chrome字典的value中，header作為key
        # 5. header重新指定讀取下一條chrome的名稱，seq list清空，重複上述
        # 6. 因為是以碰到下一行'>'開頭判定是否結束，但最後一條沒有下一條了，長字串只存在swq list中，所以要再補一個放入chrome字典的語法

    return chrome

def main():
    os.makedirs('output_fa', exist_ok=True)
    chrome = readseq('GCF_000001405.40_GRCh38.p14_genomic.fna')
    length_counts = Counter()

    for chrname, chrseq in chrome.items():
        if not chrname.startswith('NC_'):
            continue

        a = CCGG_positions(chrseq)
        c = 1

        merged_fa_path = os.path.join('output_fa', f'{chrname}_rrbs_frags.fa')
        with open(merged_fa_path, 'w', encoding='utf-8') as f2:
            for b in range(len(a) - 1):
                cut_start = a[b] + 1
                cut_end = a[b + 1] + 1
                cut_interval = cut_end - cut_start

                if 40 <= cut_interval <= 220:
                    length_counts[cut_interval] += 1
                    f2.write(f'>{chrname}_frag{c}\n')
                    f2.write(chrseq[cut_start:cut_end] + '\n')
                    c += 1

    sorted_length_counts = dict(sorted(length_counts.items()))
    x = list(sorted_length_counts.keys())
    y = list(sorted_length_counts.values())

    plt.figure(figsize=(12, 5))
    plt.xticks(range(40, 230, 10))

    # 以plt.bar畫圖
    # plt.bar(x, y, width=1.0, color='#2B5C8F', edgecolor='none')
    # plt.xticks(range(40, 221, 10))
    # plt.xlim(38, 222)

    # 以histogram畫圖
    plt.hist(x, bins=range(40, 230, 10), weights=y, edgecolor = 'k', color='skyblue', alpha=0.8)

    plt.title('MspI Fragment Length Distribution (40-220 bp)')
    plt.xlabel('MspI Fragment Length (bp)')
    plt.ylabel('MspI Fragment Count')
    plt.grid(axis='y', linestyle='--', alpha=0.5)
    plt.tight_layout()

    plt.savefig('mspI_fragment_distribution.png', dpi=300)

if __name__ == "__main__":
    main()


# In[ ]:




